package com.hotel;

import com.hotel.Booking.Status;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class HotelController {
    record BookingRequest(String guestName, String phone, Integer roomNumber,
                          LocalDate checkIn, LocalDate checkOut) {}

    private final RoomRepository rooms;
    private final HotelRepository hotels;
    private final BookingRepository bookings;

    public HotelController(RoomRepository rooms, BookingRepository bookings, HotelRepository hotels) {
        this.hotels = hotels;
        this.rooms = rooms;
        this.bookings = bookings;
    }

    @GetMapping("/rooms")
    List<Room> rooms() { return rooms.findAll(); }

    record RoomRequest(Integer roomNumber, String type, Integer rate, Long hotelId) {}

    // Adds a room, or updates type and rate if the number exists
    @PostMapping("/rooms")
    Room saveRoom(@RequestBody RoomRequest r) {
        if (r.roomNumber() == null || r.roomNumber() <= 0 || r.type() == null
                || r.type().isBlank() || r.rate() == null || r.rate() <= 0)
            throw bad("Enter a room number, type and rate above zero");
        Room room = new Room(r.roomNumber(), r.type().trim(), r.rate());
        if (r.hotelId() == null) throw bad("Choose a hotel");
        room.hotel = hotels.findById(r.hotelId()).orElseThrow(() -> bad("Hotel not found"));
        return rooms.save(room);
    }

    @DeleteMapping("/rooms/{number}")
    synchronized void deleteRoom(@PathVariable Integer number) {
        if (bookings.existsByRoomRoomNumber(number))
            throw bad("This room has booking history and can't be deleted");
        rooms.deleteById(number);
    }

    @GetMapping("/bookings")
    List<Booking> bookings() { return bookings.findAll(); }

    // synchronized stops two requests taking the same room (single server only)
    @PostMapping("/bookings")
    synchronized Booking create(@RequestBody BookingRequest r) {
        if (r.guestName() == null || r.guestName().isBlank() || r.phone() == null
                || !r.phone().matches("[0-9+ \\-]{7,15}"))
            throw bad("Enter a guest name and a valid phone number");
        if (r.roomNumber() == null || r.checkIn() == null || r.checkOut() == null
                || r.checkIn().isBefore(LocalDate.now()) || !r.checkOut().isAfter(r.checkIn()))
            throw bad("Choose a room and valid dates");
        Room room = rooms.findById(r.roomNumber()).orElseThrow(() -> bad("Room not found"));
        if (bookings.overlaps(r.roomNumber(), r.checkIn(), r.checkOut()))
            throw bad("Room is already booked for those dates");

        Booking b = new Booking();
        b.guestName = r.guestName().trim();
        b.phone = r.phone();
        b.room = room;
        b.checkIn = r.checkIn();
        b.checkOut = r.checkOut();
        b.calculateTotal();
        return bookings.save(b);
    }

    @PatchMapping("/bookings/{id}")
    synchronized Booking update(@PathVariable Long id, @RequestParam Status status) {
        Booking b = bookings.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
        LocalDate today = LocalDate.now();
        boolean allowed = switch (status) {
            case CHECKED_IN -> b.status == Status.BOOKED
                    && !today.isBefore(b.checkIn) && today.isBefore(b.checkOut);
            case CANCELLED -> b.status == Status.BOOKED;
            case CHECKED_OUT -> b.status == Status.CHECKED_IN;
            case BOOKED -> false;
        };
        if (!allowed) throw bad("That status change is not allowed");
        if (status == Status.CHECKED_OUT && today.isBefore(b.checkOut)) {
            double nightly = b.total / ChronoUnit.DAYS.between(b.checkIn, b.checkOut);
            b.checkOut = today.isAfter(b.checkIn) ? today : b.checkIn.plusDays(1);
            b.total = nightly * ChronoUnit.DAYS.between(b.checkIn, b.checkOut);
        }
        b.status = status;
        return bookings.save(b);
    }

    private static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
