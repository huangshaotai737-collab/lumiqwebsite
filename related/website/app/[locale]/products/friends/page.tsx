import {withSiteContent} from "@/components/content/SiteContentBoundary";
import CompanionsPage from "@/components/CompanionsPage";
import {localizedMetadata} from "@/lib/metadata";

export const generateMetadata = localizedMetadata("productFriends");
export default withSiteContent(CompanionsPage);
