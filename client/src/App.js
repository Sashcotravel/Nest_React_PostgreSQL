import { UserList } from "./components/UserList";
import styles from "./App.module.css";
import CreateUserForm from "./components/CreateUserForm";
import { useUsers } from "./hooks/useUsers";

function App() {
  const {
    users,
    loading,
    error,
    addUser,
    updateExistingUser,
    deleteExistingUser,
  } = useUsers();

  if (error) {
    return (
      <div className={styles.container}>
        <p className={styles.error}>Error loading users: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>User Management System</h1>
      {loading && <p>Processing...</p>}

      <UserList
        users={users}
        onUpdate={updateExistingUser}
        onDelete={deleteExistingUser}
      />

      <hr className={styles.divider} />

      <CreateUserForm onAdd={addUser} />
    </div>
  );
}

export default App;
