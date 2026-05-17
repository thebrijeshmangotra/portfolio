"use client";

const forwordToEmailAction = async () => {
  const emailAddress = "bmangotra5@gmail.com";
  const emailSubject = "Interested to hire me ?";
  const isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const mailtoLink = `mailto:${emailAddress}`;

  if (isiOS) {
    window.location.href = mailtoLink;
    window.open(mailtoLink, "_blank");
  } else {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${encodeURIComponent(
        emailSubject
      )}`,
      "_blank"
    );
  }
};

export { forwordToEmailAction };
