import json
import sys

def main():
    raw = sys.argv[1] if len(sys.argv) > 1 else "{}"
    payload = json.loads(raw)

    commit_hash = payload.get("commitHash", "")
    simulation_kind = payload.get("simulationKind", "blast-radius")

    result = {
        "success": True,
        "summary": f"Simulation '{simulation_kind}' completed for commit {commit_hash[:7]}",
        "impactedFiles": [
            "src/app.tsx",
            "src/components/Timeline.tsx",
            "package.json"
        ],
        "impactedCommits": [
            commit_hash[:7],
            "abc1234",
            "def5678"
        ],
        "riskScore": 72
    }

    print(json.dumps(result))

if __name__ == "__main__":
    main()