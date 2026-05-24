import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData, type Users } from "./store/slice/dashboard";
import type { AppDispatch, RootState } from "./store";

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const dashboardData = useSelector((state: RootState) => state.dashboard);
  const [searchText, setSearchText] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none");

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  const filteredUsers = [...dashboardData.users]
    .filter((user) => {
      const searchValue = searchText.toLowerCase();
      const matchesSearch =
        user.firstName.toLowerCase().includes(searchValue) ||
        user.lastName.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue) ||
        user.phone.toLowerCase().includes(searchValue);

      const matchesGender =
        genderFilter === "all" || user.gender.toLowerCase() === genderFilter;

      return matchesSearch && matchesGender;
    })
    .sort((a, b) => {
      if (sortBy === "name-asc") return a.firstName.localeCompare(b.firstName);
      if (sortBy === "name-desc") return b.firstName.localeCompare(a.firstName);
      if (sortBy === "age-asc") return a.age - b.age;
      if (sortBy === "age-desc") return b.age - a.age;
      return 0;
    });
  return (
    <div>
      <div style={{ marginBottom: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search name, email, phone"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)}>
          <option value="all">All Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="none">No Sort</option>
          <option value="name-asc">Name A to Z</option>
          <option value="name-desc">Name Z to A</option>
          <option value="age-asc">Age Low to High</option>
          <option value="age-desc">Age High to Low</option>
        </select>
      </div>

      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {dashboardData.isLoading ? (
            <tr>
              <td colSpan={6}>Loading...</td>
            </tr>
          ) : dashboardData.error ? (
            <tr>
              <td colSpan={6}>{dashboardData.error}</td>
            </tr>
          ) : filteredUsers.length === 0 ? (
            <tr>
              <td colSpan={6}>No users found</td>
            </tr>
          ) : (
            filteredUsers.map((user: Users) => (
              <tr key={user.id}>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.phone}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Dashboard
