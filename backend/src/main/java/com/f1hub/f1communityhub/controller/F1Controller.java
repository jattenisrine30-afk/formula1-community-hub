package com.f1hub.f1communityhub.controller;

import com.f1hub.f1communityhub.service.F1Service;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/f1")
@RequiredArgsConstructor
public class F1Controller {

    private final F1Service f1Service;

    @GetMapping(value = "/{season}/races", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> getRaces(@PathVariable String season) {
        return ResponseEntity.ok(f1Service.getSeasonRaces(season));
    }

    @GetMapping(value = "/{season}/races/{round}/results", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> getRaceResults(@PathVariable String season, @PathVariable int round) {
        return ResponseEntity.ok(f1Service.getRaceResults(season, round));
    }

    @GetMapping(value = "/{season}/standings/drivers", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> getDriverStandings(@PathVariable String season) {
        return ResponseEntity.ok(f1Service.getDriverStandings(season));
    }
}