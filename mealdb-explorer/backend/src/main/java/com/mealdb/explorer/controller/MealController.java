package com.mealdb.explorer.controller;

import com.mealdb.explorer.service.MealService;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MealController {
	
	
    private final MealService service;

    public MealController(MealService service) {
        this.service = service;
    }

    @GetMapping("/categories")
    public Mono<ResponseEntity<Object>> categories() {
        return service.getCategories().map(ResponseEntity::ok);
    }

    @GetMapping("/category/{name}")
    public Mono<ResponseEntity<Object>> byCategory(@PathVariable String name) {
        return service.getMealsByCategory(name).map(ResponseEntity::ok);
    }

    @GetMapping("/search")
    public Mono<ResponseEntity<Object>> search(@RequestParam String meal) {
        if (meal == null || meal.trim().isEmpty()) {
            return Mono.just(ResponseEntity.badRequest().body("meal query required"));
        }
        return service.searchMeal(meal).map(ResponseEntity::ok);
    }

    @GetMapping("/meals/{id}")
    public Mono<ResponseEntity<Object>> lookup(@PathVariable String id) {
        return service.lookupById(id).map(ResponseEntity::ok);
    }

    @GetMapping("/random")
    public Mono<ResponseEntity<Object>> random() {
        return service.randomMeal().map(ResponseEntity::ok);
    }
}
