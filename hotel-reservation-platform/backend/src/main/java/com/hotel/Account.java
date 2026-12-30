package com.hotel;

import jakarta.persistence.*;

@Entity
public class Account {
    @Id public String username;
    public String password;
}
