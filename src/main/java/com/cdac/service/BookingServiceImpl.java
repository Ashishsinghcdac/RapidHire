package com.cdac.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.cdac.custom_exceptions.ResourceNotFoundException;
import com.cdac.dao.BookingDao;
import com.cdac.dao.PaymentDao;
import com.cdac.dao.ServiceProviderDao;
import com.cdac.dao.UserDao;
import com.cdac.dto.BookingRequestDto;
import com.cdac.dto.BookingResponseDto;
import com.cdac.entity.BookingStatus;
import com.cdac.entity.Bookings;
import com.cdac.entity.Payment;
import com.cdac.entity.PaymentStatus;
import com.cdac.entity.ServiceProvider;
import com.cdac.entity.TransactionType;
import com.cdac.entity.User;
import com.cdac.entity.UserRole;
import com.cdac.utils.ServiceResult;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {
	private final UserDao userDao;
	private final ServiceProviderDao serviceProviderDao;
	private final BookingDao bookingDao;
	private final PaymentDao paymentDao;
	private final WalletTransactionService walletTransactionService;
	private final EmailService emailService;

	@Override
	public BookingResponseDto bookService(String email, BookingRequestDto dto) {
		User customer = userDao.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        ServiceProvider sp = serviceProviderDao.findById(dto.getServiceProviderId())
                .orElseThrow(() -> new ResourceNotFoundException("Service Provider not found"));
        
        BigDecimal servicePrice = sp.getPrice();
        
        //  Wallet balance check
        if (customer.getWalletAmount().compareTo(servicePrice) < 0) {
            throw new IllegalStateException("Insufficient wallet balance.");
        }
       // Deduct amount from user wallet
        customer.setWalletAmount(customer.getWalletAmount().subtract(servicePrice));
        userDao.save(customer);

        Bookings booking = new Bookings();
        booking.setUser(customer);
        booking.setServiceProvider(sp);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setTotalPrice(sp.getPrice());

        Bookings saved = bookingDao.save(booking);
        
        Payment payment = new Payment();
        payment.setBookings(booking);
        payment.setAmount(servicePrice);
        payment.setStatus(PaymentStatus.SUCCESS);
        paymentDao.save(payment);
        
        walletTransactionService.recordTransaction(customer, servicePrice, TransactionType.BOOKING_DEBIT,
                "Amount debited for booking service: " + sp.getServices().getName(),
                booking,
                payment
        );

        // map to DTO
        BookingResponseDto res = new BookingResponseDto();
        res.setBookingId(saved.getId());
        res.setServiceName(sp.getServices().getName());
        res.setProviderName(sp.getProvider().getName());
        res.setBookingDate(saved.getBookingDate());
        res.setStatus(saved.getStatus());
        res.setTotalPrice(saved.getTotalPrice());
        
        emailService.sendSimpleMail(
        	    customer.getEmail(),
        	    "Booking Confirmed",
        	    "Dear " + customer.getName() + ",\n\n" +
        	    "Your booking for \"" + sp.getServices().getName() + "\" on " + booking.getBookingDate() + " is confirmed.\n" +
        	    "Your service provider **" + sp.getProvider().getName() + "** is on his way!!\n\n" +
        	    "Thank you for choosing us, RAPID HIRE"
        	);


        return res;
    }

	@Override
	public ServiceResult<String> updateBookingStatus(Long bookingId, BookingStatus newStatus, String requesterEmail) {
	    Bookings booking = bookingDao.findById(bookingId)
	        .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
	    
	    if (booking.getStatus() == BookingStatus.COMPLETED) {
	        return ServiceResult.failure("Cannot update status. Booking is already marked as COMPLETED.");
	    }
	    
	    if (booking.getStatus() == BookingStatus.CANCELLED) {
	        return ServiceResult.failure("Cannot update status. Booking is already marked as CANCELLED.");
	    }

	    User requester = userDao.findByEmail(requesterEmail)
	        .orElseThrow(() -> new ResourceNotFoundException("User not found"));

	    UserRole role = requester.getRole();

	    switch (newStatus) {
	    
	    default:
	        if (role.equals(UserRole.ADMIN)) {
	            
	            break;
	        }

	        
	        switch (newStatus) {
	            case CONFIRMED:
	            case COMPLETED:
	                // Only the assigned service provider can confirm or complete
	                if (!role.equals(UserRole.SERVICE_PROVIDER) ||
	                    !booking.getServiceProvider().getProvider().getId().equals(requester.getId())) {
	                    return ServiceResult.failure("Only the assigned service provider can change status to " + newStatus);
	                }
	                break;

	            case CANCELLED:
	                // Only the customer can cancel their own booking
	                if (!role.equals(UserRole.USER) ||
	                    !booking.getUser().getId().equals(requester.getId())) {
	                    return ServiceResult.failure("Only the customer can cancel this booking.");
	                }
	                break;

	            default:
	                return ServiceResult.failure("Unauthorized status change.");
	        }
	        break;
	}

	    booking.setStatus(newStatus);
	    booking.setUpdatedOn(LocalDateTime.now());
	    bookingDao.save(booking);
	    
	    if (newStatus == BookingStatus.COMPLETED) {
	        distributePayment(booking);

	        // Send completion email with rating prompt
	        User customer = booking.getUser();
	        ServiceProvider sp = booking.getServiceProvider();

	        emailService.sendSimpleMail(
	            customer.getEmail(),
	            "Service Completed - We'd Love Your Feedback!",
	            "Dear " + customer.getName() + ",\n\n" +
	            "Your service \"" + sp.getServices().getName() + "\" provided by " +
	            sp.getProvider().getName() + " on " + booking.getBookingDate() + " has been successfully completed.\n\n" +
	            "We’d love to hear about your experience. Please take a moment to rate and review the service.\n\n" +
	            "Thank you for choosing Rapid Hire!"
	        );

	    } else if (newStatus == BookingStatus.CANCELLED) {
	        refundToCustomer(booking);

	        // Send cancellation email
	        User customer = booking.getUser();
	        ServiceProvider sp = booking.getServiceProvider();

	        emailService.sendSimpleMail(
	            customer.getEmail(),
	            "Service Cancelled, your money has been refunded.",
	            "Dear " + customer.getName() + ",\n\n" +
	            "Your booking for \"" + sp.getServices().getName() + "\" scheduled on " + booking.getBookingDate() + " has been cancelled.\n\n" +
	            "We understand plans can change. You can rebook the service anytime at your convenience.\n\n" +
	            "Thank you for using Rapid Hire – we're always here to serve you!"
	        );
	    }


	    return ServiceResult.success("Booking status updated to " + newStatus);
	}

	
	private void distributePayment(Bookings booking) {
	    Payment payment = paymentDao.findByBookings(booking)
	        .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

	    BigDecimal totalAmount = payment.getAmount();
	    BigDecimal adminShare = totalAmount.multiply(new BigDecimal("0.10"));
	    BigDecimal providerShare = totalAmount.subtract(adminShare);

	    // Get admin
	    User admin = userDao.findByRole(UserRole.ADMIN)
	        .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));

	    // Get service provider
	    User provider = booking.getServiceProvider().getProvider();

	    // Distribute to wallets
	    admin.setWalletAmount(admin.getWalletAmount().add(adminShare));
	    provider.setWalletAmount(provider.getWalletAmount().add(providerShare));

	    // Save updates
	    userDao.save(admin);
	    userDao.save(provider);
	    
	    walletTransactionService.recordTransaction(admin, adminShare, TransactionType.COMMISSION, "Admin received commission", booking, payment);
	    walletTransactionService.recordTransaction(provider, providerShare, TransactionType.PAYMENT, "Provider received payment", booking, payment);
   
	}
	
	private void refundToCustomer(Bookings booking) {
	    Payment payment = paymentDao.findByBookings(booking)
	        .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

	    BigDecimal amount = payment.getAmount();

	    // Get the customer
	    User customer = booking.getUser();

	    // Refund to wallet
	    customer.setWalletAmount(customer.getWalletAmount().add(amount));

	    userDao.save(customer);
	    
	    walletTransactionService.recordTransaction(customer, amount, TransactionType.REFUND, "Money Refunded to Customer", booking, payment);
	}

}


