package com.product.product_catlog_application.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.product.product_catlog_application.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
