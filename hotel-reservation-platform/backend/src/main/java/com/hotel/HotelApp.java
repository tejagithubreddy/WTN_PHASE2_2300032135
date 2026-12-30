package com.hotel;

import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class HotelApp {
    public static void main(String[] args) {
        SpringApplication.run(HotelApp.class, args);
    }

    @Bean
    CommandLineRunner seed(RoomRepository rooms, HotelRepository hotels) {
        return args -> {
            if (rooms.count() == 0)
            rooms.saveAll(List.of(
                new Room(101, "Standard", 2000), new Room(102, "Standard", 2000),
                new Room(103, "Standard", 2000), new Room(201, "Deluxe", 3500),
                new Room(202, "Deluxe", 3500), new Room(301, "Suite", 6000)));
            if (hotels.count() == 0) {
                Hotel h = new Hotel();
                h.name = "Grand Palace";
                h.city = "Hyderabad";
                hotels.save(h);
            }
            Hotel first = hotels.findAll().get(0);
            for (Room r : rooms.findAll())
                if (r.hotel == null) { r.hotel = first; rooms.save(r); }
        };
    }
}
