package com.hotel;

import java.time.LocalDate;
import org.springframework.data.jpa.repository.*;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    @Query("""
        select count(b) > 0 from Booking b
        where b.room.roomNumber = :room
          and b.status in (com.hotel.Booking.Status.BOOKED, com.hotel.Booking.Status.CHECKED_IN)
          and b.checkIn < :checkOut and b.checkOut > :checkIn
        """)
    boolean overlaps(Integer room, LocalDate checkIn, LocalDate checkOut);

    boolean existsByRoomRoomNumber(Integer roomNumber);

    java.util.List<Booking> findByCustomer(String customer);

    boolean existsByCustomerAndRoomHotelIdAndStatus(String customer, Long hotelId, Booking.Status status);
}
