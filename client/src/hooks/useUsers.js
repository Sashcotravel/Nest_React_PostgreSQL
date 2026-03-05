import { useState, useCallback, useEffect } from "react";
import { api } from "../api";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addUser = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const newUserResponse = await api.createUser(userData);
      const newUser = newUserResponse.data || newUserResponse;
      setUsers((prev) => [...prev, newUser]);
      return { success: true };
    } catch (err) {
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const updateExistingUser = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedUserResponse = await api.updateUser(userData);
      const updatedUser = updatedUserResponse.data || userData;

      setUsers((prev) =>
        prev.map((u) =>
          u.id === updatedUser.id ? { ...u, ...updatedUser } : u,
        ),
      );
      return { success: true, message: updatedUserResponse.message };
    } catch (err) {
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const deleteExistingUser = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return { success: true, message: response.message };
    } catch (err) {
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateExistingUser,
    deleteExistingUser,
  };
};
