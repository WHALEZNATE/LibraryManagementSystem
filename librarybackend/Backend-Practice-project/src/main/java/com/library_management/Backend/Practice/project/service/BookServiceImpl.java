package com.library_management.Backend.Practice.project.service;

import com.library_management.Backend.Practice.project.enitiy.Book;
import com.library_management.Backend.Practice.project.exceptionhandling.ResourceNotFoundException;
import com.library_management.Backend.Practice.project.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookRepository bookRepository;

    @Override
    public Book createBook(Book book) {
        return bookRepository.save(book);
    }

    @Override
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @Override
    public Book getBookById(Long id) {
        Optional<Book> optionalBook = bookRepository.findById(id);
        if (optionalBook.isPresent()) {
            return optionalBook.get();
        }
        throw new ResourceNotFoundException("Book not found with id: " + id);
    }

    @Override
    public Book getBookByName(String bookName) {
        return bookRepository.findAll()
                .stream()
                .filter(b -> b.getBookName().equalsIgnoreCase(bookName))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with name: " + bookName));
    }

    @Override
    public List<Book> getBooksByAuthor(String bookAuthor) {
        return bookRepository.findAll()
                .stream()
                .filter(b -> b.getBookAuthor().equalsIgnoreCase(bookAuthor))
                .collect(java.util.stream.Collectors.toList());
    }

    @Override
    public List<Book> getBooksByAuthorAndName(String bookAuthor, String bookName) {
        return bookRepository.findAll()
                .stream()
                .filter(b -> b.getBookAuthor().equalsIgnoreCase(bookAuthor)
                        && b.getBookName().equalsIgnoreCase(bookName))
                .collect(java.util.stream.Collectors.toList());
    }

    @Override
    public Book updateBook(Book book, Long id) {
        Optional<Book> optionalBook = bookRepository.findById(id);
        if (optionalBook.isPresent()) {
            Book bookToUpdate = optionalBook.get();
            bookToUpdate.setBookName(book.getBookName());
            bookToUpdate.setBookAuthor(book.getBookAuthor());
            bookToUpdate.setBookISBN(book.getBookISBN());
            bookToUpdate.setBookPublisher(book.getBookPublisher());
            bookToUpdate.setBookDescription(book.getBookDescription());
            bookToUpdate.setBookCategory(book.getBookCategory());
            bookToUpdate.setBookStatus(book.getBookStatus());
            return bookRepository.save(bookToUpdate);
        }
        throw new ResourceNotFoundException("Book not found with id: " + id);
    }

    @Override
    public void deleteBook(Long id) {
        Optional<Book> optionalBook = bookRepository.findById(id);
        if (optionalBook.isPresent()) {
            bookRepository.delete(optionalBook.get());
        } else {
            throw new ResourceNotFoundException("Book not found with id: " + id);
        }
    }
}