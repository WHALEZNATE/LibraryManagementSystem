package com.library_management.Backend.Practice.project.controller;

import com.library_management.Backend.Practice.project.enitiy.Book;
import com.library_management.Backend.Practice.project.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/books")
public class BookController {

    @Autowired
    private BookService bookService;

    @PostMapping
    public ResponseEntity<Book> createBook(@RequestBody Book book) {
        return ResponseEntity.ok(bookService.createBook(book));
    }

    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        return ResponseEntity.ok(bookService.getAllBooks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        return ResponseEntity.ok(bookService.getBookById(id));
    }

    @GetMapping("/search/name")
    public ResponseEntity<Book> getBookByName(@RequestParam String bookName) {
        return ResponseEntity.ok(bookService.getBookByName(bookName));
    }

    @GetMapping("/search/author")
    public ResponseEntity<List<Book>> getBooksByAuthor(@RequestParam String bookAuthor) {
        return ResponseEntity.ok(bookService.getBooksByAuthor(bookAuthor));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Book>> getBooksByAuthorAndName(
            @RequestParam String bookAuthor,
            @RequestParam String bookName) {
        return ResponseEntity.ok(bookService.getBooksByAuthorAndName(bookAuthor, bookName));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@RequestBody Book book, @PathVariable Long id) {
        return ResponseEntity.ok(bookService.updateBook(book, id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
        return ResponseEntity.ok("Book deleted successfully.");
    }
}