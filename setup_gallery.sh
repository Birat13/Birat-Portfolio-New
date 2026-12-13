#!/bin/bash
# Quick setup script for adding photos to gallery

# This script helps set up your gallery photos
# Make sure you have your motorcycle.jpg and adventure.jpg ready

ASSETS_DIR="portfolio-website/src/assets"

echo "📸 Gallery Photo Setup"
echo "===================="
echo ""
echo "Looking for assets directory..."

if [ -d "$ASSETS_DIR" ]; then
  echo "✓ Found: $ASSETS_DIR"
  echo ""
  echo "Current files in assets:"
  ls -1 "$ASSETS_DIR"
  echo ""
  echo "To add your photos:"
  echo "1. Copy motorcycle.jpg to: $ASSETS_DIR/"
  echo "2. Copy adventure.jpg to: $ASSETS_DIR/"
  echo ""
  echo "Then refresh your browser at http://localhost:5173/"
else
  echo "✗ Assets directory not found!"
  echo "Make sure you're running this from the project root"
fi
