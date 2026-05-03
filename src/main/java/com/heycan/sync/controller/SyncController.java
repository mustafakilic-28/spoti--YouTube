package com.heycan.sync.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class SyncController {

    @GetMapping("/youtube/list")
    public List<Map<String, String>> getYoutubeList(@RequestParam String url) {
        // Burada YouTube API ile şarkılar çekilecek
        return List.of(
            Map.of("title", "Örnek Şarkı 1"),
            Map.of("title", "Örnek Şarkı 2")
        );
    }

    @PostMapping("/sync/start")
    public Map<String, String> startSync() {
        return Map.of("status", "Aktarım başladı!");
    }
}