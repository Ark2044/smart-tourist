"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PanicAlert, TouristLocation } from "@/types";
import { speechService } from "@/lib/services/speech";
import { geolocationService } from "@/lib/services/geolocation";
import { notificationService } from "@/lib/services/notifications";
import { StorageServiceFactory } from "@/lib/services/storage";
import { toast } from "sonner";

interface PanicButtonProps {
  touristId: string;
  currentLocation?: TouristLocation;
  onPanicTriggered: (alert: PanicAlert) => void;
  language: string;
}

export function PanicButton({
  touristId,
  currentLocation,
  onPanicTriggered,
  language,
}: PanicButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastTranscript, setLastTranscript] = useState("");
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    // Initialize services and check permissions
    const initializeServices = async () => {
      try {
        // Request microphone permission
        await speechService.requestMicrophonePermission();
        setHasPermission(true);

        // Request notification permission
        await notificationService.requestPermission();

        console.log("Services initialized successfully");
      } catch (error) {
        console.error("Error initializing services:", error);
      }
    };

    initializeServices();
  }, []);

  const triggerPanicAlert = async (
    type: "manual" | "voice",
    transcript?: string
  ) => {
    try {
      let location = currentLocation;

      // If no current location, try to get real-time location
      if (!location) {
        try {
          const realTimeLocation =
            await geolocationService.getCurrentPosition();
          realTimeLocation.touristId = touristId;
          location = realTimeLocation;
        } catch (error) {
          console.error("Failed to get location:", error);
          toast.error("Location not available. Cannot send panic alert.");
          return;
        }
      }

      // Get address from coordinates
      const address = await geolocationService.getAddressFromCoordinates(
        location.lat,
        location.lng
      );

      const alert: PanicAlert = {
        id: `panic_${Date.now()}`,
        touristId,
        location: {
          lat: location.lat,
          lng: location.lng,
          address,
        },
        timestamp: new Date(),
        type,
        message:
          type === "voice"
            ? "Voice-activated emergency alert"
            : "Manual panic button pressed",
        audioTranscript: transcript,
        status: "active",
      };

      // Save alert to storage
      const storageService = await StorageServiceFactory.getInstance();
      await storageService.saveAlert(alert);

      // Trigger callback
      onPanicTriggered(alert);

      // Show emergency notification
      await notificationService.showEmergencyAlert({
        touristId,
        location: address,
        type: type === "voice" ? "panic" : "panic",
        timestamp: new Date(),
      });

      // Show toast confirmation
      toast.error("🚨 PANIC ALERT SENT!", {
        description: `Emergency services notified. Location: ${address}`,
        duration: 10000,
      });
    } catch (error) {
      console.error("Error triggering panic alert:", error);
      toast.error("Failed to send panic alert. Please try again.");
    }
  };

  const startVoiceRecording = async () => {
    if (!hasPermission) {
      toast.error("Microphone permission required for voice commands.");
      return;
    }

    try {
      setIsListening(true);

      // Use the real speech service
      const transcript = await speechService.startListening({
        language,
        continuous: false,
        interimResults: false,
      });

      setLastTranscript(transcript);
      await processVoiceCommand(transcript);
    } catch (error) {
      console.error("Error with voice recording:", error);
      toast.error("Voice recording failed. Please try again.");
    } finally {
      setIsListening(false);
    }
  };

  const stopVoiceRecording = () => {
    speechService.stopListening();
    setIsListening(false);
  };

  const processVoiceCommand = async (transcript: string) => {
    setIsProcessing(true);

    try {
      // Check if transcript contains panic keywords using the speech service
      const containsPanicKeyword = speechService.containsPanicKeywords(
        transcript,
        language
      );

      if (containsPanicKeyword) {
        toast.success(`Panic command detected: "${transcript}"`);
        await triggerPanicAlert("voice", transcript);
      } else {
        toast.info(
          `Voice detected: "${transcript}" - No emergency keyword found.`
        );
      }
    } catch (error) {
      console.error("Error processing voice command:", error);
      toast.error("Error processing voice command.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleManualPanic = () => {
    triggerPanicAlert("manual");
  };

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          <h3 className="text-lg font-bold text-red-600">
            Emergency Assistance
          </h3>

          {/* Manual Panic Button */}
          <Button
            onClick={handleManualPanic}
            className="w-32 h-32 rounded-full bg-red-600 hover:bg-red-700 text-white text-xl font-bold shadow-lg"
            disabled={isProcessing}
          >
            🚨
            <br />
            PANIC
          </Button>

          <p className="text-sm text-gray-600">
            Press for immediate emergency assistance
          </p>

          {/* Voice Activation */}
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-2">Voice Activation</h4>
            <div className="space-y-3">
              <Button
                onClick={isListening ? stopVoiceRecording : startVoiceRecording}
                variant={isListening ? "destructive" : "outline"}
                className="w-full"
                disabled={isProcessing}
              >
                {isListening ? (
                  <>🎤 Listening... (Tap to stop)</>
                ) : (
                  <>🎤 Hold to Speak (Voice Command)</>
                )}
              </Button>

              {isProcessing && (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm text-blue-600">
                    Processing voice...
                  </span>
                </div>
              )}

              {lastTranscript && (
                <div className="bg-gray-50 p-3 rounded text-sm">
                  <span className="font-semibold">Last detected: </span>
                  &ldquo;{lastTranscript}&rdquo;
                </div>
              )}

              <div className="text-xs text-gray-500">
                <p className="font-semibold">
                  Voice Commands ({language.toUpperCase()}):
                </p>
                <p>{speechService.getPanicKeywords(language).join(", ")}</p>
              </div>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="bg-blue-50 p-4 rounded-lg text-left">
            <h4 className="font-semibold text-blue-800 mb-2">Safety Tips</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Use voice commands in any supported language</li>
              <li>• Your location will be automatically shared</li>
              <li>• Emergency services will be notified immediately</li>
              <li>• Stay calm and move to the nearest safe zone</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
