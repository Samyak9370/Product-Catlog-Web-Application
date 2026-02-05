package com.product.product_catlog_application.controller;

import java.io.File;
import java.io.IOException;
import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.product.product_catlog_application.dto.ProductResponseDTO;
import com.product.product_catlog_application.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

private final ProductService productService;
    public ProductController(ProductService productService) {
        this.productService=productService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String addProduct(
            @RequestParam String name,
            @RequestParam Double price,
            @RequestParam  @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam Boolean isDamage,
            @RequestParam MultipartFile image
    )  throws IOException{

 if (image == null || image.isEmpty()) {
        return "Image is missing";
    }

    String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";
    File dir = new File(uploadDir);
    if (!dir.exists()) {
        dir.mkdirs();
    }

    String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
    File destination = new File(dir, fileName);

    image.transferTo(destination);
        ProductResponseDTO dtoSave=new ProductResponseDTO();
        dtoSave.setName(name);
        dtoSave.setPrice(price);
        dtoSave.setDate(date);
        dtoSave.setDamage(isDamage);
        dtoSave.setImageName(fileName);

        productService.saveProduct(dtoSave);
     return "Product Saved Successfully";
    }

    @GetMapping
    public List<ProductResponseDTO> getProducts() {
        return productService.getAllProduct();
    }
   @DeleteMapping("/{id}")
public String deleteProduct(@PathVariable Long id) {
    return productService.deleteProductById(id);
}

   
}
