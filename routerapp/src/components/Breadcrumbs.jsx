import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const breadcrumbNameMap = {
  about: "About Us",
  dashboard: "Dashboard",
  users: "Users",
  posts: "Posts",
};

async function fetchUserName(userId) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  if (!res.ok) return `User #${userId}`;
  const data = await res.json();
  return data.name;
}

async function fetchPostTitle(postId) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if (!res.ok) return `Post #${postId}`;
  const data = await res.json();
  return data.title.length > 20 ? data.title.slice(0, 20) + "..." : data.title;
}

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const [labels, setLabels] = useState({});

  useEffect(() => {
    async function resolveLabels() {
      const newLabels = {};
      for (let i = 0; i < pathnames.length; i++) {
        const segment = pathnames[i];
        const parent = i > 0 ? pathnames[i - 1] : null;

        if (breadcrumbNameMap[segment]) {
          newLabels[segment] = breadcrumbNameMap[segment];
        } else if (!isNaN(segment) && parent === "users") {
          newLabels[segment] = await fetchUserName(segment);
        } else if (!isNaN(segment) && parent === "posts") {
          newLabels[segment] = await fetchPostTitle(segment);
        } else {
          newLabels[segment] =
            segment.charAt(0).toUpperCase() + segment.slice(1);
        }
      }
      setLabels(newLabels);
    }
    resolveLabels();
  }, [location]);

  return (
    <nav style={{ margin: "1rem 0" }}>
      <Link to="/">Home</Link>
      {pathnames.map((value, index) => {
        const to = "/" + pathnames.slice(0, index + 1).join("/");
        const isLast = index === pathnames.length - 1;
        const label = labels[value] || value;

        return (
          <span key={to} style={{ marginLeft: "8px" }}>
            / {isLast ? label : <Link to={to}>{label}</Link>}
          </span>
        );
      })}
    </nav>
  );
}
