package com.library_management.Backend.Practice.project.service;

import com.library_management.Backend.Practice.project.enitiy.Book;

import java.util.List;

public interface BookService {

    Book createBook(Book book);

    List<Book> getAllBooks();

    Book getBookById(Long id);

    Book getBookByName(String bookName);

    List<Book> getBooksByAuthor(String bookAuthor);

    List<Book> getBooksByAuthorAndName(String bookAuthor, String bookName);

    Book updateBook(Book book, Long id);

    void deleteBook(Long id);
}