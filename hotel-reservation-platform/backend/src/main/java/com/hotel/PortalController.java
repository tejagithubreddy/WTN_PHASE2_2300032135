package com.hotel;

import com.hotel.Booking.Status;
import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class PortalController {
    record Signup(String username, String password) {}

    private final AccountRepository accounts;
    private final HotelRepository hotels;
    private final RoomRepository rooms;
    private final BookingRepository bookings;
    private final ReviewRepository reviews;
    private final PasswordEncoder encoder;
    private final HotelController desk;

    public PortalController(AccountRepository accounts, HotelRepository hotels, RoomRepository rooms,
            BookingRepository bookings, ReviewRepository reviews, PasswordEncoder encoder, HotelController desk) {
        this.accounts = accounts;
        this.hotels = hotels;
        this.rooms = rooms;
        this.bookings = bookings;
        this.reviews = reviews;
        this.encoder = encoder;
        this.desk = desk;
    }

    @PostMapping("/register")
    synchronized void register(@RequestBody Signup s) {
        if (s.username() == null || !s.username().matches("[a-z0-9_]{3,20}")
                || s.password() == null || s.password().length() < 6)
            throw bad("Username: 3-20 lowercase letters or digits. Password: at least 6 characters");
        if (s.username().equals("admin") || s.username().equals("reception") || accounts.existsById(s.username()))
            throw bad("Username is taken");
        Account a = new Account();
        a.username = s.username();
        a.password = encoder.encode(s.password());
        accounts.save(a);
    }

    @GetMapping("/hotels")
    List<Hotel> hotels() { return hotels.findAll(); }

    @PostMapping("/hotels")
    Hotel saveHotel(@RequestBody Hotel h) {
        if (h.name == null || h.name.isBlank() || h.city == null || h.city.isBlank())
            throw bad("Enter the hotel name and city");
        return hotels.save(h);
    }

    @GetMapping("/my/available")
    List<Room> available(@RequestParam Long hotelId, @RequestParam LocalDate checkIn, @RequestParam LocalDate checkOut) {
        if (checkIn.isBefore(LocalDate.now()) || !checkOut.isAfter(checkIn)) throw bad("Choose valid dates");
        return rooms.findAll().stream()
            .filter(r -> r.hotel != null && r.hotel.id.equals(hotelId)
                    && !bookings.overlaps(r.roomNumber, checkIn, checkOut))
            .toList();
    }

    @PostMapping("/my/bookings")
    Booking book(@RequestBody HotelController.BookingRequest r, Principal user) {
        Booking b = desk.create(r);
        b.customer = user.getName();
        return bookings.save(b);
    }

    @GetMapping("/my/bookings")
    List<Booking> mine(Principal user) { return bookings.findByCustomer(user.getName()); }

    @PatchMapping("/my/bookings/{id}/cancel")
    Booking cancel(@PathVariable Long id, Principal user) {
        Booking b = bookings.findById(id).filter(x -> user.getName().equals(x.customer))
            .orElseThrow(() -> bad("Booking not found"));
        return desk.update(b.id, Status.CANCELLED);
    }

    @GetMapping("/reviews")
    List<Review> reviews() { return reviews.findAll(); }

    @PostMapping("/reviews")
    Review review(@RequestBody Review in, Principal user) {
        if (in.rating < 1 || in.rating > 5 || in.comment == null || in.comment.isBlank() || in.comment.length() > 500)
            throw bad("Give a rating from 1 to 5 and a comment up to 500 characters");
        if (!bookings.existsByCustomerAndRoomHotelIdAndStatus(user.getName(), in.hotelId, Status.CHECKED_OUT))
            throw bad("You can review a hotel after you check out");
        Review r = new Review();
        r.hotelId = in.hotelId;
        r.customer = user.getName();
        r.rating = in.rating;
        r.comment = in.comment.trim();
        return reviews.save(r);
    }

    private static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
