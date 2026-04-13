import requests
import sys
from datetime import datetime

class AirForceBenefitsAPITester:
    def __init__(self, base_url="https://af-benefits-hub.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {response_data}")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_get_ranks(self):
        """Test getting all available ranks"""
        success, response = self.run_test("Get Ranks", "GET", "ranks", 200)
        if success:
            # Validate response structure
            if 'enlisted' in response and 'officers' in response:
                enlisted_count = len(response['enlisted'])
                officers_count = len(response['officers'])
                print(f"✅ Found {enlisted_count} enlisted ranks and {officers_count} officer ranks")
                
                # Check for expected ranks
                enlisted_ranks = [r['rank'] for r in response['enlisted']]
                officer_ranks = [r['rank'] for r in response['officers']]
                
                expected_enlisted = ['E-1', 'E-2', 'E-3', 'E-4', 'E-5', 'E-6', 'E-7', 'E-8', 'E-9']
                expected_officers = ['O-1', 'O-2', 'O-3', 'O-4', 'O-5', 'O-6', 'O-7', 'O-8', 'O-9', 'O-10']
                
                if all(rank in enlisted_ranks for rank in expected_enlisted):
                    print("✅ All expected enlisted ranks present")
                else:
                    print("❌ Missing some enlisted ranks")
                    
                if all(rank in officer_ranks for rank in expected_officers):
                    print("✅ All expected officer ranks present")
                else:
                    print("❌ Missing some officer ranks")
                    
                return True
            else:
                print("❌ Invalid response structure - missing 'enlisted' or 'officers'")
                return False
        return False

    def test_calculate_pay_enlisted(self):
        """Test pay calculation for enlisted personnel"""
        test_cases = [
            {"rank": "E-4", "years_of_service": 2, "expected_monthly": 2633.10},
            {"rank": "E-6", "years_of_service": 8, "expected_monthly": 4025.70},
            {"rank": "E-9", "years_of_service": 20, "expected_monthly": 7929.30}
        ]
        
        all_passed = True
        for case in test_cases:
            success, response = self.run_test(
                f"Calculate Pay {case['rank']} with {case['years_of_service']} years",
                "POST",
                "calculate-pay",
                200,
                data={"rank": case["rank"], "years_of_service": case["years_of_service"]}
            )
            
            if success:
                if response.get('monthly_base_pay') == case['expected_monthly']:
                    print(f"✅ Correct pay calculation: ${response.get('monthly_base_pay')}")
                else:
                    print(f"❌ Incorrect pay - Expected: ${case['expected_monthly']}, Got: ${response.get('monthly_base_pay')}")
                    all_passed = False
                    
                # Check annual pay calculation
                expected_annual = case['expected_monthly'] * 12
                if response.get('annual_base_pay') == expected_annual:
                    print(f"✅ Correct annual pay: ${response.get('annual_base_pay')}")
                else:
                    print(f"❌ Incorrect annual pay - Expected: ${expected_annual}, Got: ${response.get('annual_base_pay')}")
                    all_passed = False
            else:
                all_passed = False
                
        return all_passed

    def test_calculate_pay_officers(self):
        """Test pay calculation for officers"""
        test_cases = [
            {"rank": "O-1", "years_of_service": 2, "expected_monthly": 3785.70},
            {"rank": "O-3", "years_of_service": 6, "expected_monthly": 6784.50},
            {"rank": "O-5", "years_of_service": 16, "expected_monthly": 9943.20}
        ]
        
        all_passed = True
        for case in test_cases:
            success, response = self.run_test(
                f"Calculate Pay {case['rank']} with {case['years_of_service']} years",
                "POST",
                "calculate-pay",
                200,
                data={"rank": case["rank"], "years_of_service": case["years_of_service"]}
            )
            
            if success:
                if response.get('monthly_base_pay') == case['expected_monthly']:
                    print(f"✅ Correct pay calculation: ${response.get('monthly_base_pay')}")
                else:
                    print(f"❌ Incorrect pay - Expected: ${case['expected_monthly']}, Got: ${response.get('monthly_base_pay')}")
                    all_passed = False
                    
                # Check rank title
                expected_titles = {
                    "O-1": "Second Lieutenant (2d Lt)",
                    "O-3": "Captain (Capt)",
                    "O-5": "Lieutenant Colonel (Lt Col)"
                }
                expected_title = expected_titles.get(case['rank'])
                if response.get('rank_title') == expected_title:
                    print(f"✅ Correct rank title: {response.get('rank_title')}")
                else:
                    print(f"❌ Incorrect rank title - Expected: {expected_title}, Got: {response.get('rank_title')}")
                    all_passed = False
            else:
                all_passed = False
                
        return all_passed

    def test_invalid_pay_calculation(self):
        """Test pay calculation with invalid data"""
        success, response = self.run_test(
            "Calculate Pay with Invalid Rank",
            "POST",
            "calculate-pay",
            200,  # API should handle gracefully
            data={"rank": "INVALID", "years_of_service": 5}
        )
        
        if success:
            # Should return 0 pay for invalid rank
            if response.get('monthly_base_pay') == 0.0:
                print("✅ Correctly handled invalid rank")
                return True
            else:
                print(f"❌ Should return 0 for invalid rank, got: {response.get('monthly_base_pay')}")
                return False
        return False

def main():
    print("🚀 Starting Air Force Benefits Hub API Tests")
    print("=" * 60)
    
    tester = AirForceBenefitsAPITester()
    
    # Run all tests
    tests = [
        ("Root API Endpoint", tester.test_root_endpoint),
        ("Get Ranks", tester.test_get_ranks),
        ("Calculate Pay - Enlisted", tester.test_calculate_pay_enlisted),
        ("Calculate Pay - Officers", tester.test_calculate_pay_officers),
        ("Invalid Pay Calculation", tester.test_invalid_pay_calculation)
    ]
    
    for test_name, test_func in tests:
        print(f"\n{'='*20} {test_name} {'='*20}")
        try:
            test_func()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
    
    # Print final results
    print(f"\n{'='*60}")
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())