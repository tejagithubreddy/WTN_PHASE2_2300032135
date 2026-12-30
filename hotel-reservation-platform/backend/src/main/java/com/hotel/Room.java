package com.hotel;

import jakarta.persistence.*;

@Entity
public class Room {
    @Id public Integer roomNumber;
    public String type;
    public int rate;
    @ManyToOne public Hotel hotel;

    protected Room() {}

    public Room(Integer roomNumber, String type, int rate) {
        this.roomNumber = roomNumber;
        this.type = type;
        this.rate = rate;
    }
}
