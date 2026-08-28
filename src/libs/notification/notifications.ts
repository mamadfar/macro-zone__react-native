import { cancelAllScheduledNotificationsAsync, requestPermissionsAsync, scheduleNotificationAsync, setNotificationHandler, type SchedulableTriggerInputTypes } from "expo-notifications";

setNotificationHandler({
    handleNotificaiton: async () => ({
        shouldShowAlert: true,
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false
    })
})

export const requestPermissions = async (): Promise<boolean> => {
    const { status} = await requestPermissionsAsync();
    return status === 'granted';
}

export const scheduleMealReminders = async () => {
    await cancelAllScheduledNotificationsAsync();
  
    await scheduleNotificationAsync({
      content: {
        title: 'MacroZone',
        body: "Don't forget to log your lunch!",
      },
      trigger: {
        type: SchedulableTriggerInputTypes.DAILY,
        hour: 12,
        minute: 0,
      },
    });
  
    await scheduleNotificationAsync({
      content: {
        title: 'MacroZone',
        body: 'Time to log your dinner!',
      },
      trigger: {
        type: SchedulableTriggerInputTypes.DAILY,
        hour: 18,
        minute: 0,
      },
    });
  };
  
  export const cancelMealReminders = async () => {
    await cancelAllScheduledNotificationsAsync();
  };