"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  StreamVideo,
  StreamCall,
  StreamVideoClient,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/v2/index.css";
import { getCallData } from "@/actions/call";
import { Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import CallRoom from "./_components/CallRoom";

export default function CallPage() {
  const { callId } = useParams();
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [callData, setCallData] = useState(null);

  useEffect(() => {
    async function init() {
      try {
        const data = await getCallData(callId);
        if (data.error) {
          setError(data.error);
          return;
        }
        setCallData(data);
      } catch (err) {
        console.error("Call init error:", err);
        setError("Failed to load call. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [callId]);

  const handleLeave = useCallback(() => {
    router.push(
      callData?.isInterviewer ? "/dashboard" : "/appointments"
    );
  }, [router, callData?.isInterviewer]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0b] gap-4">
        <Loader2 size={32} className="text-amber-400 animate-spin" />
        <p className="text-stone-400 text-sm">Joining call…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0b] gap-5 text-center px-6">
        <span className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <AlertCircle size={24} className="text-red-400" />
        </span>
        <div>
          <h2 className="text-xl font-serif text-stone-100 mb-1">Unable to join</h2>
          <p className="text-stone-400 text-sm">{error}</p>
        </div>
        <Button variant="outline" onClick={() => router.push("/appointments")}>
          Back to appointments
        </Button>
      </div>
    );
  }

  if (!callData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0b] gap-4">
        <Loader2 size={32} className="text-amber-400 animate-spin" />
        <p className="text-stone-400 text-sm">Loading call…</p>
      </div>
    );
  }

  return (
    <CallRoom
      callId={callId}
      token={callData.token}
      apiKey={process.env.NEXT_PUBLIC_STREAM_API_KEY}
      currentUser={callData.currentUser}
      booking={callData.booking}
      isInterviewer={callData.isInterviewer}
    />
  );
}