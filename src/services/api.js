/**
 * API Service for Cyber Guardian Backend
 */
import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

class CyberGuardianAPI {
  // Attack endpoints
  async simulateAttack(type) {
    try {
      const response = await axios.post(`${API_BASE}/attack/${type}`);
      return response.data;
    } catch (error) {
      console.error(`Attack simulation failed:`, error);
      throw error;
    }
  }

  async toggleAutoMode(enable) {
    try {
      const response = await axios.post(`${API_BASE}/attack/auto-mode?enable=${enable}`);
      return response.data;
    } catch (error) {
      console.error('Auto-mode toggle failed:', error);
      throw error;
    }
  }

  async getAutoModeStatus() {
    try {
      const response = await axios.get(`${API_BASE}/attack/auto-mode/status`);
      return response.data;
    } catch (error) {
      console.error('Failed to get auto-mode status:', error);
      throw error;
    }
  }

  // Logs endpoints
  async getLogs() {
    try {
      const response = await axios.get(`${API_BASE}/logs`);
      return response.data;
    } catch (error) {
      console.error('Failed to get logs:', error);
      throw error;
    }
  }

  async getRecentLogs(limit = 10) {
    try {
      const response = await axios.get(`${API_BASE}/logs/recent?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Failed to get recent logs:', error);
      throw error;
    }
  }

  async clearLogs() {
    try {
      const response = await axios.delete(`${API_BASE}/logs/clear`);
      return response.data;
    } catch (error) {
      console.error('Failed to clear logs:', error);
      throw error;
    }
  }

  // Detection endpoints
  async runDetection() {
    try {
      const response = await axios.get(`${API_BASE}/detect`);
      return response.data;
    } catch (error) {
      console.error('Detection failed:', error);
      throw error;
    }
  }

  async getThreats() {
    try {
      const response = await axios.get(`${API_BASE}/detect/threats`);
      return response.data;
    } catch (error) {
      console.error('Failed to get threats:', error);
      throw error;
    }
  }

  async runSecurityScan() {
    try {
      const response = await axios.post(`${API_BASE}/detect/scan`);
      return response.data;
    } catch (error) {
      console.error('Security scan failed:', error);
      throw error;
    }
  }

  async resolveThreat(threatId) {
    try {
      const response = await axios.post(`${API_BASE}/detect/threats/${threatId}/resolve`);
      return response.data;
    } catch (error) {
      console.error('Failed to resolve threat:', error);
      throw error;
    }
  }

  // Defence endpoints
  async getDefenceStatus() {
    try {
      const response = await axios.get(`${API_BASE}/defence/status`);
      return response.data;
    } catch (error) {
      console.error('Failed to get defence status:', error);
      throw error;
    }
  }

  async getBlockedIPs() {
    try {
      const response = await axios.get(`${API_BASE}/defence/blocked-ips`);
      return response.data;
    } catch (error) {
      console.error('Failed to get blocked IPs:', error);
      throw error;
    }
  }

  async blockIP(ip, reason) {
    try {
      const response = await axios.post(`${API_BASE}/defence/block-ip`, { 
        ip_address: ip, 
        reason 
      });
      return response.data;
    } catch (error) {
      console.error('Failed to block IP:', error);
      throw error;
    }
  }

  async unblockIP(ip) {
    try {
      const response = await axios.post(`${API_BASE}/defence/unblock-ip`, { 
        ip_address: ip 
      });
      return response.data;
    } catch (error) {
      console.error('Failed to unblock IP:', error);
      throw error;
    }
  }

  async emergencyLockdown() {
    try {
      const response = await axios.post(`${API_BASE}/defence/emergency-lockdown`);
      return response.data;
    } catch (error) {
      console.error('Emergency lockdown failed:', error);
      throw error;
    }
  }

  async getDefenceStatistics() {
    try {
      const response = await axios.get(`${API_BASE}/defence/statistics`);
      return response.data;
    } catch (error) {
      console.error('Failed to get defence statistics:', error);
      throw error;
    }
  }

  // Dashboard endpoints
  async getDashboardStats() {
    try {
      const response = await axios.get(`${API_BASE}/dashboard/stats`);
      return response.data;
    } catch (error) {
      console.error('Failed to get dashboard stats:', error);
      throw error;
    }
  }

  async getTimeline() {
    try {
      const response = await axios.get(`${API_BASE}/dashboard/timeline`);
      return response.data;
    } catch (error) {
      console.error('Failed to get timeline:', error);
      throw error;
    }
  }

  async getOverview() {
    try {
      const response = await axios.get(`${API_BASE}/dashboard/overview`);
      return response.data;
    } catch (error) {
      console.error('Failed to get overview:', error);
      throw error;
    }
  }

  async getAlerts() {
    try {
      const response = await axios.get(`${API_BASE}/dashboard/alerts`);
      return response.data;
    } catch (error) {
      console.error('Failed to get alerts:', error);
      throw error;
    }
  }

  async getRealTimeData() {
    try {
      const response = await axios.get(`${API_BASE}/dashboard/real-time`);
      return response.data;
    } catch (error) {
      console.error('Failed to get real-time data:', error);
      throw error;
    }
  }

  // Health check
  async healthCheck() {
    try {
      const response = await axios.get('http://localhost:8000/api/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
}

export default new CyberGuardianAPI();
