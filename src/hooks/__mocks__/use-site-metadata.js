import { fn } from "storybook/test";

export const useSiteMetadata = fn(() => ({
  description:
    "Protecting and enhancing Foxley Woods for wildlife and the local community.",
  locale: "en",
  organisationName: "Friends of Foxley",
  siteUrl: "https://www.friendsoffoxley.co.uk",
  title: "Friends of Foxley",
  social: {
    facebook: "https://www.facebook.com/FriendsOfFoxley",
  },
})).mockName("useSiteMetadata");
