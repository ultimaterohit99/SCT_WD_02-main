package com.example.stopwatch.model;

public class LapRecord {

    private int lapNumber;

    private String lapTime;

    public LapRecord() {

    }

    public LapRecord(int lapNumber, String lapTime) {

        this.lapNumber = lapNumber;

        this.lapTime = lapTime;

    }

    public int getLapNumber() {

        return lapNumber;

    }

    public void setLapNumber(int lapNumber) {

        this.lapNumber = lapNumber;

    }

    public String getLapTime() {

        return lapTime;

    }

    public void setLapTime(String lapTime) {

        this.lapTime = lapTime;

    }

}