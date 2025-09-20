"use client";

import { useEffect, useState } from "react";
import Webcam from "react-webcam";
import LoginForm from "./LoginForm";

export default function Home({ adminId, posterId }) {
  const [showForm, setShowForm] = useState(false);

  const playNotificationSound = () => {
    const audio = new Audio("/tune.mp3"); // Path to the ringtone file
    audio.play().catch((error) => {
      console.error("Error playing the sound:", error);
    });

    return () => {
      audio.pause(); // Stop the audio if the component unmounts
      audio.currentTime = 0; // Reset the audio to the beginning
    };
  };
  const requestNotificationPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (stream) {
        playNotificationSound();
      }
    } catch (error) {
      console.error("Error requesting notification permission:", error);
    }
  };
  useEffect(() => {
    requestNotificationPermission();
  }, [adminId, posterId]);
  return (
    <div style={{
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh"
}}>

            <LoginForm adminId={adminId} posterId={posterId} />
            </div>
 
  );
}
