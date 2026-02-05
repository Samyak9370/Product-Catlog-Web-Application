package com.product.product_catlog_application.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.product.product_catlog_application.dto.ProductResponseDTO;
import com.product.product_catlog_application.model.Product;
import com.product.product_catlog_application.repository.ProductRepository;


@Service
public class ProductServiceImp implements ProductService {
    private final ProductRepository productRepository;
  public ProductServiceImp(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public String saveProduct(ProductResponseDTO dto) {
      Product product=Product.builder()
      .name(dto.getName())
      .date(dto.getDate())
      .imageName(dto.getImageName())
      .damage(dto.getDamage())
      .imageName(dto.getImageName())
      .build()
      ;
        productRepository.save(product);
        return "Saved the Product Sucessfully";
    }

    @Override
    public List<ProductResponseDTO> getAllProduct() {
    List<Product> products=productRepository.findAll();
    if(products.isEmpty()){
        return new ArrayList<>();
    }
    List<ProductResponseDTO> dtolList=new ArrayList<>();
    for(Product product:products){
    ProductResponseDTO dto=new ProductResponseDTO();
    dto.setId(product.getId());
    dto.setName(product.getName());
    dto.setPrice(product.getPrice());
    dto.setDate(product.getDate());
    dto.setDamage(product.getDamage());
    dto.setImageName(product.getImageName());
    dtolList.add(dto);
}
    return dtolList;
        }

    @Override
    public String deleteProductById(Long id) {
        productRepository.deleteById(id);
        return "Delete the Product Sucessfully";
    }

   
    
}
