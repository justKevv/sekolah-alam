export type SocialSettings = {
	address: string;
	email: string;
	phone: string;
	emailUrl: string;
	phoneUrl: string;
	whatsAppUrl: string;
	facebookUrl: string;
	youtubeUrl: string;
	instagramUrl: string;
};

export const SOCIAL_SETTINGS_QUERY = `*[_type == "socialSettings" && _id == "socialSettingsContent"][0]{
  address,
  email,
  phone,
  "emailUrl": select(
    defined(email) && email != "" => "mailto:" + email,
    "/"
  ),
  "phoneUrl": select(
    defined(phone) && phone != "" => "tel:" + phone,
    "/"
  ),
  "whatsAppUrl": select(
    defined(phone) && phone != "" => "https://wa.me/" + phone,
    "/"
  ),
  "facebookUrl": select(
    defined(facebook) && facebook != "" => "https://www.facebook.com/" + facebook,
    "/"
  ),
  "youtubeUrl": select(
    defined(youtube) && youtube != "" => "https://www.youtube.com/@" + youtube,
    "/"
  ),
  "instagramUrl": select(
    defined(instagram) && instagram != "" => "https://www.instagram.com/" + instagram,
    "/"
  )
}`;
