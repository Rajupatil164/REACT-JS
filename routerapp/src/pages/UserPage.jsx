import { useParams } from "react-router-dom";

export default function UserPage() {
  const { id } = useParams();
  return <h1>User Profile for ID: {id}</h1>;
}
