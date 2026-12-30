package com.hotel;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Entity
public class Booking {
    public enum Status { BOOKED, CHECKED_IN, CHECKED_OUT, CANCELLED }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    public String guestName;
    public String phone;
    public String customer;
    @ManyToOne public Room room;
    public LocalDate checkIn;
    public LocalDate checkOut;
    @Enumerated(EnumType.STRING) public Status status = Status.BOOKED;
    public double total;

    public void calculateTotal() {
        total = ChronoUnit.DAYS.between(checkIn, checkOut) * room.rate * 1.12;
    }
}
