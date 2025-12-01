package com.example.challenge.repository;

import com.example.challenge.model.Challenge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface ChallengeRepository extends JpaRepository<Challenge, Long> {
    Optional<Challenge> findByDate(LocalDate date);
    java.util.List<Challenge> findByUser(com.example.challenge.model.User user);
    Optional<Challenge> findByDateAndUser(LocalDate date, com.example.challenge.model.User user);
}
