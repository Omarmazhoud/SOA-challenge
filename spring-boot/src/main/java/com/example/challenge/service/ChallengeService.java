package com.example.challenge.service;

import com.example.challenge.model.Challenge;
import com.example.challenge.model.User;
import com.example.challenge.repository.ChallengeRepository;
import com.example.challenge.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Random;

@Service
public class ChallengeService {

    private final ChallengeRepository challengeRepository;
    private final UserRepository userRepository;
    private final ApiService apiService;
    private final Random random = new Random();

    public ChallengeService(ChallengeRepository challengeRepository, UserRepository userRepository, ApiService apiService) {
        this.challengeRepository = challengeRepository;
        this.userRepository = userRepository;
        this.apiService = apiService;
    }

    public List<Challenge> getChallengesForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return challengeRepository.findByUser(user);
    }

    public Challenge getDailyChallengeForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        LocalDate today = LocalDate.now();
        return challengeRepository.findByDateAndUser(today, user)
                .orElseGet(() -> createDailyChallenge(user));
    }

    private Challenge createDailyChallenge(User user) {
        Map<String, String> activity = apiService.getRandomActivity();
        Challenge newChallenge = new Challenge(
            activity.get("title"),
            activity.get("description"),
            activity.get("category"),
            LocalDate.now()
        );
        newChallenge.setUser(user);
        return challengeRepository.save(newChallenge);
    }

    public Challenge createRandomChallengeForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Map<String, String> activity = apiService.getRandomActivity();
        Challenge newChallenge = new Challenge(
            activity.get("title"),
            activity.get("description"),
            activity.get("category"),
            LocalDate.now().plusDays(random.nextInt(7) + 1)
        );
        newChallenge.setUser(user);
        return challengeRepository.save(newChallenge);
    }

    public Map<String, Object> markAsCompleted(Long id) {
        Challenge challenge = challengeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Challenge not found"));
        
        User user = challenge.getUser();
        challengeRepository.delete(challenge);
        
        // Generate a new challenge for the user to replace the completed one
        Challenge newChallenge = createRandomChallengeForUser(user.getId());
        
        return Map.of("deleted", true, "newChallenge", newChallenge);
    }

    public Map<String, Object> getSurprise(Long userId) {
        // For surprise, we can generate a temporary challenge or fetch one without saving
        // Or save it as a "Surprise" challenge.
        // Let's just fetch a random activity and a joke.
        Map<String, String> activity = apiService.getRandomActivity();
        String joke = apiService.getJoke();
        
        return Map.of(
            "activity", activity,
            "joke", joke
        );
    }
    
    public Challenge deleteChallenge(Long id) {
         Challenge challenge = challengeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Challenge not found"));
         User user = challenge.getUser();
         challengeRepository.deleteById(id);
         return createRandomChallengeForUser(user.getId());
    }
    public Challenge createChallenge(Challenge challenge, User user) {
        challenge.setUser(user);
        return challengeRepository.save(challenge);
    }
    
    public Challenge createChallengeForUser(Long userId, Challenge challenge) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        challenge.setUser(user);
        return challengeRepository.save(challenge);
    }
}
