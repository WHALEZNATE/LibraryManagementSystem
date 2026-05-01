package com.library_management.Backend.Practice.project.repository;

import com.library_management.Backend.Practice.project.enitiy.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
}