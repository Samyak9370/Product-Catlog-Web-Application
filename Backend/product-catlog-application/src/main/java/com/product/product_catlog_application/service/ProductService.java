package com.product.product_catlog_application.service;

import java.util.List;

import com.product.product_catlog_application.dto.ProductResponseDTO;

public interface ProductService {
   String saveProduct(ProductResponseDTO productResponseDTO);
   String deleteProductById(Long id);
   List<ProductResponseDTO> getAllProduct();

}
