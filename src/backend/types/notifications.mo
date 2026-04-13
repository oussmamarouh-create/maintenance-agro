import Common "common";

module {
  public type NotificationType = {
    #maintenanceReminder;
    #bookingApproaching;
    #systemAlert;
    #socialLike;
    #socialComment;
    #socialFollow;
    #newMessage;
  };

  public type Notification = {
    id : Common.EntityId;
    recipientId : ?Common.EntityId;
    notifType : NotificationType;
    title : Text;
    message : Text;
    timestamp : Common.Timestamp;
    isRead : Bool;
  };

  public type CreateNotificationRequest = {
    notifType : NotificationType;
    title : Text;
    message : Text;
  };
};
