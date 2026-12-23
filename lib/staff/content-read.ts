import "server-only";
import {createStaffSanityClient} from "@/lib/staff/sanity-write";
import type {StaffRole} from "@/lib/staff/config";

export type ContentSection = "news" | "gallery" | "brochure" | "photos";
export type ContentItem = {
  _id: string;
  title?: string;
  category?: string;
  summary?: string;
  content?: string;
  description?: string;
  order?: number;
  imageUrl?: string;
  publish?: boolean;
  fileName?: string;
  pdfUrl?: string;
};
export type PhotoSettings = {
  home?: {_id?: string; heroImageUrl?: string; heroSecondaryImageUrl?: string; heroTertiaryImageUrl?: string};
  about?: {_id?: string; imageUrl?: string; detailImageUrl?: string};
};
export type ContentData = {items?: ContentItem[]; item?: ContentItem | PhotoSettings | null; canDelete: boolean};
export type ReviewItem = {
  _id: string;
  section: "news" | "gallery" | "brochure";
  payloadJson: string;
  submittedByName?: string;
  submittedByRole?: string;
  submittedAt?: string;
};

// Call only after checking the current user's permissions.
export async function readStaffContent(section: ContentSection, role: StaffRole): Promise<ContentData> {
  const canDelete = role === "owner" || role === "principal";
  const sanity = createStaffSanityClient();
  if (section === "news") {
    const items = await sanity.fetch<ContentItem[]>(`*[_type == "news"] | order(publishedAt desc){_id,title,category,summary,"content":pt::text(content),publishedAt}`);
    return {items, canDelete};
  }
  if (section === "gallery") {
    const items = await sanity.fetch<ContentItem[]>(`*[_type == "gallery"] | order(order asc, _createdAt desc){_id,title,description,order,"imageUrl":image.asset->url}`);
    return {items, canDelete};
  }
  if (section === "photos") {
    const item = await sanity.fetch<PhotoSettings>(`{
      "home": *[_type == "homeSettings"][0]{_id,"heroImageUrl":heroImage.asset->url,"heroSecondaryImageUrl":heroSecondaryImage.asset->url,"heroTertiaryImageUrl":heroTertiaryImage.asset->url},
      "about": *[_type == "aboutSettings"][0]{_id,"imageUrl":image.asset->url,"detailImageUrl":detailImage.asset->url}
    }`);
    return {item, canDelete: false};
  }
  const item = await sanity.fetch<ContentItem | null>(`*[_type == "brochure"] | order(_updatedAt desc)[0]{_id,title,publish,"fileName":pdf.asset->originalFilename,"pdfUrl":pdf.asset->url}`);
  return {item, canDelete};
}

export async function readPendingReviews() {
  return createStaffSanityClient().fetch<ReviewItem[]>(`*[_type == "staffContentSubmission" && status == "pending"] | order(submittedAt asc){
    _id, section, targetId, payloadJson, submittedByName, submittedByRole, submittedAt
  }`);
}
