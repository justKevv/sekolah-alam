import {
	fieldLocalizedCollectionTypes,
	type Locale,
	type LocalizedEntryType,
	localeParams,
} from "./localization";

function localizedValue(field: string) {
	return `coalesce(${field}[language == $locale][0].value, ${field}[language == $baseLocale][0].value)`;
}

function localizedImage(field: string) {
	return `${field}{..., "url": asset->url, "alt": ${localizedValue("alt")}}`;
}

function localizedGalleryItem() {
	return `_key, "url": image.asset->url, "alt": coalesce(${localizedValue("alt")}, ${localizedValue("image.alt")})`;
}

export const aboutPageQuery = `
*[_type == "aboutPage"][0]{
  _id,
  _type,
  sections[]{
    _key,
    "title": ${localizedValue("title")},
    people[]{
      _key,
      name,
      "jobTitle": ${localizedValue("jobTitle")},
      "subtitle": ${localizedValue("subtitle")},
      ${localizedImage("image")}
    }
  }
}`;

export const kegiatanQuery = `
*[_type == "kegiatan"][0]{
  _id,
  _type,
  "yangAkanDatang": yangAkanDatang{
    "images": images[]{
      _key,
      "url": asset->url,
      "alt": ${localizedValue("alt")}
    }
  },
  kegiatanTerlaksana[]{
    _key,
    dateAdded,
    "title": ${localizedValue("title")},
    "description": ${localizedValue("description")},
    "images": images[]{
      _key,
      "url": asset->url,
      "alt": ${localizedValue("alt")}
    }
  }
}`;

export const lokusSaiQuery = `
*[_type == "lokusSai"][0]{
  _id,
  _type,
  "description": ${localizedValue("description")},
  gallery[]{${localizedGalleryItem()}}
}`;

export const sahabatSaiQuery = `
*[_type == "sahabatSai"][0]{
  _id,
  _type,
  "description": ${localizedValue("description")},
  gallery[]{
    _key,
    ${localizedImage("image")},
    "alt": coalesce(${localizedValue("alt")}, ${localizedValue("image.alt")})
  },
  partners[]{
    _key,
    ${localizedImage("image")}
  }
}`;

export const unitUsahaQuery = `
*[_type == "unitUsaha"][0]{
  _id,
  _type,
  "description": ${localizedValue("description")},
  units[]{
    _key,
    "name": ${localizedValue("name")},
    ${localizedImage("image")}
  }
}`;

export const alumniQuery = `
*[_type == "alumni"][0]{
  _id,
  _type,
  "description": ${localizedValue("description")},
  gallery[]{${localizedGalleryItem()}},
  alumni[]{
    _key,
    name,
    "journey": ${localizedValue("journey")},
    ${localizedImage("image")}
  }
}`;

export const guruYangMenginspirasiQuery = `
*[_type == "guruYangMenginspirasi" && _id == "guruContent"][0]{
  _id,
  _type,
  publishedAt,
  "description": ${localizedValue("description")},
  gallery[]{${localizedGalleryItem()}}
}`;

const articleFields = `
  _id,
  _type,
  "title": ${localizedValue("title")},
  publishedAt,
  image{...},
  "imageUrl": image.asset->url,
  "body": ${localizedValue("body")}
`;

const karyaFields = `
  _id,
  _type,
  "title": ${localizedValue("title")},
  dateAdded,
  ${localizedImage("image")},
  "imageUrl": image.asset->url,
  "description": ${localizedValue("description")},
  karyas[]{
    _key,
    "title": ${localizedValue("title")},
    link
  }
`;

const programFields = `
  _id,
  _type,
  "name": ${localizedValue("name")},
  "title": ${localizedValue("title")},
  "description": ${localizedValue("description")},
  "gallery": gallery[]{
    _key,
    "url": image.asset->url,
    "alt": ${localizedValue("alt")}
  }
`;

const documentFields: Record<LocalizedEntryType, string> = {
	berita: articleFields,
	artikel: articleFields,
	opini: articleFields,
	blog: articleFields,
	karya: karyaFields,
	program: programFields,
};

const documentOrder: Record<LocalizedEntryType, string> = {
	berita: "order(publishedAt desc)",
	artikel: "order(publishedAt desc)",
	opini: "order(publishedAt desc)",
	blog: "order(publishedAt desc)",
	karya: "order(dateAdded desc)",
	program: "order(_createdAt asc)",
};

function assertLocalizedEntryType(
	schemaType: string,
): asserts schemaType is LocalizedEntryType {
	if (
		!fieldLocalizedCollectionTypes.includes(schemaType as LocalizedEntryType)
	) {
		throw new Error(`Unsupported localized document type: ${schemaType}`);
	}
}

export function translatedDocumentListQuery(schemaType: LocalizedEntryType) {
	assertLocalizedEntryType(schemaType);

	const order = documentOrder[schemaType];

	return `*[
    _type == $schemaType &&
    !(_id in path("drafts.**"))
  ]${order ? ` | ${order}` : ""}{
    ${documentFields[schemaType]},
    "slug": slug.current
  }`;
}

export function translatedDocumentBySlugQuery(schemaType: LocalizedEntryType) {
	assertLocalizedEntryType(schemaType);

	return `*[
    _type == $schemaType &&
    slug.current == $slug &&
    !(_id in path("drafts.**"))
  ][0]{
    ${documentFields[schemaType]},
    "slug": slug.current
  }`;
}

export function translatedDocumentByIdQuery(schemaType: LocalizedEntryType) {
	assertLocalizedEntryType(schemaType);

	return `*[
    _type == $schemaType &&
    _id == $id &&
    !(_id in path("drafts.**"))
  ][0]{
    ${documentFields[schemaType]},
    "slug": slug.current
  }`;
}

export function translatedDocumentListParams(
	schemaType: LocalizedEntryType,
	locale: Locale,
) {
	return { schemaType, ...localeParams(locale) };
}

export function translatedDocumentBySlugParams(
	schemaType: LocalizedEntryType,
	locale: Locale,
	slug: string,
) {
	return { schemaType, slug, ...localeParams(locale) };
}

export function translatedDocumentByIdParams(
	schemaType: LocalizedEntryType,
	locale: Locale,
	id: string,
) {
	return { schemaType, id, ...localeParams(locale) };
}

const featuredPostFields = `
  _id,
  _type,
  "title": ${localizedValue("title")},
  publishedAt,
  image{...},
  "imageUrl": image.asset->url + "?w=800&auto=format",
  "body": ${localizedValue("body")},
  "slug": slug.current
`;

export const featuredContentQuery = `
*[_type == "featured" && _id == "homepageSettings"][0]{
  _id,
  _type,
  title,
  "heroVideoUrl": heroVideoUrl,
  featuredPosts[]{
    _key,
    _ref,
    "post": *[_id == ^._ref && !(_id in path("drafts.**"))]{${featuredPostFields}}[0]
  },
  "communityImages": communityImage[]{
    _key,
    "imageUrl": asset->url + "?w=800&auto=format"
  }
}`;
