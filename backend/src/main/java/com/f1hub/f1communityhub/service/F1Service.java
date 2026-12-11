package com.f1hub.f1communityhub.service;

import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@RequiredArgsConstructor
public class F1Service {

    private final RestTemplate restTemplate;

    private static final String BASE_URL = "https://api.jolpi.ca/ergast/f1";

    // limit=100 : évite que les anciennes saisons (beaucoup de pilotes) soient tronquées
    private static final String LIMIT = "?limit=100";

    @Cacheable(value = "races", key = "#season")
    public String getSeasonRaces(String season) {
        checkSeason(season);
        return restTemplate.getForObject(BASE_URL + "/" + season + "/races" + LIMIT, String.class);
    }

    @Cacheable(value = "raceResults", key = "#season + '-' + #round")
    public String getRaceResults(String season, int round) {
        checkSeason(season);
        return restTemplate.getForObject(
                BASE_URL + "/" + season + "/" + round + "/results" + LIMIT, String.class);
    }

    @Cacheable(value = "driverStandings", key = "#season")
    public String getDriverStandings(String season) {
        checkSeason(season);
        return restTemplate.getForObject(
                BASE_URL + "/" + season + "/driverstandings" + LIMIT, String.class);
    }

    // Seules les années à 4 chiffres sont acceptées : empêche d'injecter autre chose dans l'URL appelée
    private void checkSeason(String season) {
        if (season == null || !season.matches("\\d{4}")) {
            throw new IllegalArgumentException("Saison invalide : utilise une année à 4 chiffres");
        }
    }
}