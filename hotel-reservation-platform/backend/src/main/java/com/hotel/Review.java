package com.hotel;

import jakarta.persistence.*;

@Entity
public class Review {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    public Long hotelId;
    public String customer;
    public int rating;
    @Column(length = 500) public String comment;
}
