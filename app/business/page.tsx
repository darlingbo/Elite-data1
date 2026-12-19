import { permanentRedirect } from "next/navigation";

// The bulk page moved to /bulk. Old links and bookmarks to /business still work.
export default function BusinessRedirect() {
  permanentRedirect("/bulk");
}
