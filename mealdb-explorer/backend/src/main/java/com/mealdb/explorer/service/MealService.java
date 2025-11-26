package com.mealdb.explorer.service;

import com.github.benmanes.caffeine.cache.Cache;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class MealService {

    private final WebClient webClient;
    private final Cache<String, Object> cache;
    private final String apiKey;

    public MealService(@Value("${themealdb.key}") String apiKey, Cache<String, Object> cache) {
        this.apiKey = apiKey;
        this.cache = cache;
        this.webClient = WebClient.builder()
                .baseUrl("https://www.themealdb.com/api/json/v1/" + apiKey)
                .build();
    }

    private <T> Mono<T> cached(String key, Mono<T> supplier) {
        Object cachedValue = cache.getIfPresent(key);
        if (cachedValue != null) return Mono.just((T) cachedValue);
        return supplier.doOnNext(res -> cache.put(key, res));
    }

    public Mono<Object> getCategories() {
        return cached("categories", webClient.get().uri("/list.php?c=list")
                .retrieve().bodyToMono(Object.class));
    }

    public Mono<Object> getMealsByCategory(String category) {
        String key = "category:" + category.toLowerCase();
        return cached(key, webClient.get().uri(uriBuilder -> uriBuilder
                        .path("/filter.php")
                        .queryParam("c", category)
                        .build())
                .retrieve().bodyToMono(Object.class));
    }

    public Mono<Object> searchMeal(String query) {
        String key = "search:" + query.toLowerCase();
        return cached(key, webClient.get().uri(uriBuilder -> uriBuilder
                        .path("/search.php")
                        .queryParam("s", query)
                        .build())
                .retrieve().bodyToMono(Object.class));
    }

    public Mono<Object> lookupById(String id) {
        String key = "lookup:" + id;
        return cached(key, webClient.get().uri(uriBuilder -> uriBuilder
                        .path("/lookup.php")
                        .queryParam("i", id)
                        .build())
                .retrieve().bodyToMono(Object.class));
    }

    public Mono<Object> randomMeal() {
        String key = "random";
        return webClient.get().uri("/random.php")
                .retrieve().bodyToMono(Object.class)
                .doOnNext(res -> cache.put(key, res));
    }
}

