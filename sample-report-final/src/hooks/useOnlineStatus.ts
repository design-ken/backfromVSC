import { useState, useEffect, useSyncExternalStore } from "react";

// Online status hook
function getSnapshot() {
  return navigator.onLine;
}

function getServerSnapshot() {
  return true; // Always online on server
}

function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}