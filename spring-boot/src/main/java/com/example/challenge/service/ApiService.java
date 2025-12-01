package com.example.challenge.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
import java.util.Random;

@Service
public class ApiService {

    private final RestTemplate restTemplate;
    private final Random random = new Random();

    public ApiService() {
        this.restTemplate = new RestTemplate();
    }



    public String getJoke() {
        String joke = "Why did the developer go broke? Because he used up all his cache.";
        try {
            Map<String, Object> response = restTemplate.getForObject("https://v2.jokeapi.dev/joke/Any?safe-mode", Map.class);
            if (response != null) {
                if (Boolean.FALSE.equals(response.get("error"))) {
                    String type = (String) response.get("type");
                    if ("single".equals(type)) {
                        joke = (String) response.get("joke");
                    } else if ("twopart".equals(type)) {
                        joke = response.get("setup") + " " + response.get("delivery");
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Failed to fetch joke: " + e.getMessage());
        }
        return joke;
    }

    public Map<String, String> getRandomActivity() {
        try {
            // Use Scrimba's Bored API mirror (working alternative)
            Map<String, Object> response = restTemplate.getForObject("https://apis.scrimba.com/bored/api/activity", Map.class);
            if (response != null && response.containsKey("activity")) {
                String activity = (String) response.get("activity");
                String type = (String) response.get("type");
                
                // Map Bored API types to our categories
                String category = mapBoredTypeToCategory(type);
                
                return Map.of(
                    "title", activity,
                    "description", "Complete this activity: " + activity,
                    "category", category
                );
            }
        } catch (Exception e) {
            System.err.println("Bored API error: " + e.getMessage());
            throw new RuntimeException("Failed to fetch activity from Bored API", e);
        }
        
        throw new RuntimeException("No activity received from Bored API");
    }

    private String mapBoredTypeToCategory(String boredType) {
        if (boredType == null) return "productivity";
        return switch (boredType.toLowerCase()) {
            case "recreational" -> "sport";
            case "social" -> "wellness";
            case "diy" -> "creativity";
            case "charity" -> "wellness";
            case "cooking" -> "wellness";
            case "relaxation" -> "wellness";
            case "music" -> "creativity";
            case "busywork" -> "productivity";
            case "education" -> "culture";
            default -> "productivity";
        };
    }
}
