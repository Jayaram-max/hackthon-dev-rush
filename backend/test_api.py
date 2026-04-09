"""
Quick API test script
Run this after starting the server to verify all endpoints work
"""
import requests
import time

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("Testing health endpoint...")
    response = requests.get(f"{BASE_URL}/api/health")
    print(f"✓ Health: {response.json()}")
    return response.status_code == 200

def test_attacks():
    """Test attack endpoints"""
    print("\nTesting attack simulation...")
    
    attacks = ["brute-force", "sql-injection", "port-scan", "ddos", "xss"]
    
    for attack in attacks:
        response = requests.post(f"{BASE_URL}/api/attack/{attack}")
        if response.status_code == 200:
            print(f"✓ {attack}: {response.json()['message']}")
        else:
            print(f"✗ {attack} failed")
        time.sleep(0.5)
    
    return True

def test_logs():
    """Test log endpoints"""
    print("\nTesting logs...")
    
    response = requests.get(f"{BASE_URL}/api/logs/recent")
    logs = response.json()
    print(f"✓ Recent logs: {logs['total']} logs retrieved")
    
    response = requests.get(f"{BASE_URL}/api/logs/stats")
    stats = response.json()
    print(f"✓ Log stats: {stats['total_logs']} total logs")
    
    return True

def test_detection():
    """Test detection endpoints"""
    print("\nTesting threat detection...")
    
    response = requests.get(f"{BASE_URL}/api/detect")
    detection = response.json()
    print(f"✓ Detection: {detection['total_active_threats']} active threats")
    
    response = requests.get(f"{BASE_URL}/api/detect/patterns")
    patterns = response.json()
    print(f"✓ Patterns: {patterns['patterns_detected']} patterns detected")
    
    return True

def test_defence():
    """Test defence endpoints"""
    print("\nTesting defence system...")
    
    response = requests.get(f"{BASE_URL}/api/defence/status")
    status = response.json()
    print(f"✓ Defence status: {status['blocked_ips_count']} IPs blocked")
    
    response = requests.get(f"{BASE_URL}/api/defence/statistics")
    stats = response.json()
    print(f"✓ Defence stats: {stats['success_rate']}% success rate")
    
    return True

def test_dashboard():
    """Test dashboard endpoints"""
    print("\nTesting dashboard...")
    
    response = requests.get(f"{BASE_URL}/api/dashboard/stats")
    stats = response.json()
    print(f"✓ Dashboard stats: {stats['total_attacks']} attacks, Risk: {stats['risk_level']}")
    
    response = requests.get(f"{BASE_URL}/api/dashboard/overview")
    overview = response.json()
    print(f"✓ System health: {overview['system_health']['status']}")
    
    return True

def test_auto_mode():
    """Test auto-attack mode"""
    print("\nTesting auto-attack mode...")
    
    # Enable auto mode
    response = requests.post(f"{BASE_URL}/api/attack/auto-mode?enable=true")
    print(f"✓ Auto-mode enabled: {response.json()['message']}")
    
    print("  Waiting 5 seconds for auto-attacks...")
    time.sleep(5)
    
    # Check stats
    response = requests.get(f"{BASE_URL}/api/dashboard/stats")
    stats = response.json()
    print(f"✓ Auto-attacks generated: {stats['total_attacks']} total attacks")
    
    # Disable auto mode
    response = requests.post(f"{BASE_URL}/api/attack/auto-mode?enable=false")
    print(f"✓ Auto-mode disabled")
    
    return True

def main():
    """Run all tests"""
    print("=" * 60)
    print("AI CYBER GUARDIAN - API TEST SUITE")
    print("=" * 60)
    
    try:
        tests = [
            ("Health Check", test_health),
            ("Attack Simulation", test_attacks),
            ("Logs System", test_logs),
            ("Threat Detection", test_detection),
            ("Defence System", test_defence),
            ("Dashboard", test_dashboard),
            ("Auto-Attack Mode", test_auto_mode)
        ]
        
        passed = 0
        failed = 0
        
        for name, test_func in tests:
            try:
                if test_func():
                    passed += 1
                else:
                    failed += 1
                    print(f"✗ {name} failed")
            except Exception as e:
                failed += 1
                print(f"✗ {name} error: {e}")
        
        print("\n" + "=" * 60)
        print(f"RESULTS: {passed} passed, {failed} failed")
        print("=" * 60)
        
        if failed == 0:
            print("✓ All tests passed! Backend is working correctly.")
        else:
            print("✗ Some tests failed. Check the errors above.")
    
    except requests.exceptions.ConnectionError:
        print("\n✗ ERROR: Cannot connect to backend server.")
        print("Make sure the server is running at http://localhost:8000")
        print("Run: uvicorn main:app --reload")

if __name__ == "__main__":
    main()
