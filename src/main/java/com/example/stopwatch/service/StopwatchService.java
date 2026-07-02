package com.example.stopwatch.service;

import com.example.stopwatch.model.LapRecord;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StopwatchService {

    private final List<LapRecord> laps = new ArrayList<>();

    public void addLap(LapRecord lap){

        laps.add(lap);

    }

    public List<LapRecord> getLaps(){

        return laps;

    }

    public void clear(){

        laps.clear();

    }

}