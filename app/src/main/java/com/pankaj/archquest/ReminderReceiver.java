package com.pankaj.archquest;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Shows the daily "time to learn" notification. */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "daily";
    private static final String[] MESSAGES = {
            "🏛️ 5 minutes today keeps your streak alive!",
            "🔥 Your tower is waiting for its next window.",
            "🧠 You have review cards due — keep them fresh.",
            "🚀 One lesson closer to Solution Architect."
    };

    @Override
    public void onReceive(Context c, Intent intent) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Daily learning reminder",
                NotificationManager.IMPORTANCE_DEFAULT));

        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 0, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String msg = MESSAGES[(int) ((System.currentTimeMillis() / 86400000L) % MESSAGES.length)];
        Notification n = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_notification)
                .setContentTitle("ArchQuest")
                .setContentText(msg)
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        try { nm.notify(1, n); } catch (SecurityException ignored) { }
    }
}
