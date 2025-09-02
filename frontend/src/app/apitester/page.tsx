"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:3001";

const ApiTester: React.FC = () => {
  const [token, setToken] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Configuração do axios para incluir token nas requisições
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Interceptor para adicionar token automaticamente
  api.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Teste de health check
  const testHealthCheck = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.get("/health");
      setResponse(result.data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Teste de login mockado (se você implementou o mock)
  const testGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.post("/auth/signin/google", {
        providerToken: "mock_token_123",
      });
      setResponse(result.data);
      // Salva o token se retornado
      if (result.data.session?.access_token) {
        setToken(result.data.session.access_token);
      }
      if (result.data.user?.id) {
        setUserId(result.data.user.id);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Teste de criação de hábito
  const testCreateHabit = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.post("/habits", {
        title: "Hábito de Teste",
        description: "Descrição do hábito de teste",
      });
      setResponse(result.data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Teste de listagem de hábitos
  const testGetHabits = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.get("/habits");
      setResponse(result.data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Teste de criação de usuário (se tiver rota)
  const testCreateUser = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await api.post("/users", {
        name: "Usuário Teste",
        email: `teste${Date.now()}@example.com`,
      });
      setResponse(result.data);
      if (result.data.id) {
        setUserId(result.data.id);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Teste de obtenção de usuário específico
  const testGetUser = async () => {
    if (!userId) {
      setError("ID do usuário não definido");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await api.get(`/users/${userId}`);
      setResponse(result.data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Testador de APIs</h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>Token de Autenticação:</h3>
        <input
          type="text"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Cole seu token JWT aqui"
          style={{ width: "300px", padding: "5px" }}
        />
        <p>
          <small>Token atual: {token ? "✓ Definido" : "✗ Não definido"}</small>
        </p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>ID do Usuário:</h3>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="ID do usuário"
          style={{ width: "300px", padding: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "30px" }}>
        <h3>Testes de API:</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={testHealthCheck}
            style={{
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Health Check
          </button>
          <button
            onClick={testGoogleLogin}
            style={{
              padding: "10px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Login Google (Mock)
          </button>
          <button
            onClick={testCreateUser}
            style={{
              padding: "10px",
              backgroundColor: "#ffc107",
              color: "black",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Criar Usuário
          </button>
          <button
            onClick={testGetUser}
            style={{
              padding: "10px",
              backgroundColor: "#17a2b8",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Buscar Usuário
          </button>
          <button
            onClick={testCreateHabit}
            style={{
              padding: "10px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Criar Hábito
          </button>
          <button
            onClick={testGetHabits}
            style={{
              padding: "10px",
              backgroundColor: "#6f42c1",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Listar Hábitos
          </button>
        </div>
      </div>

      {loading && <div style={{ color: "#007bff" }}>Carregando...</div>}

      {error && (
        <div
          style={{
            color: "#dc3545",
            marginBottom: "20px",
            padding: "10px",
            backgroundColor: "#f8d7da",
            border: "1px solid #f5c6cb",
          }}
        >
          <strong>Erro:</strong> {error}
        </div>
      )}

      {response && (
        <div style={{ marginTop: "20px" }}>
          <h3>Resposta da API:</h3>
          <pre
            style={{
              backgroundColor: "#f8f9fa",
              padding: "15px",
              border: "1px solid #e9ecef",
              borderRadius: "5px",
              overflow: "auto",
              maxHeight: "400px",
            }}
          >
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ApiTester;
