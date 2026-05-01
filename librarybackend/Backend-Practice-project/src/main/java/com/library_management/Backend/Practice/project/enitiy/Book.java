package com.library_management.Backend.Practice.project.enitiy;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "books")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String bookName;
    private String bookAuthor;
    private String bookISBN;
    private String bookPublisher;
    private String bookDescription;
    private String bookCategory;
    private String bookStatus;
}