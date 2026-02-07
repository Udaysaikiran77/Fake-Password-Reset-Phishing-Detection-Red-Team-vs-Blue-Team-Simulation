# Backend - Fake Password Mail

This is the backend service for the Fake Password Mail application.

## Overview

The backend is a Python Flask application that simulates email functionality and validates suspicious email patterns to help users identify phishing attempts.

## Files

- **app.py** - Main Flask application entry point
- **email_simulator.py** - Simulates email operations
- **validators.py** - Email and data validation functions
- **requirements.txt** - Python dependencies

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the application:
   ```bash
   python app.py
   ```

## Dependencies

See `requirements.txt` for the full list of Python packages required.

## Features

- Email simulation and handling
- Input validation for security
- Backend API endpoints for the frontend

## Usage

The backend provides API endpoints that are consumed by the frontend application. Ensure the backend is running before starting the frontend.
