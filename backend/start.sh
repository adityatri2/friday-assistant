#!/bin/bash

echo "Starting F.R.I.D.A.Y. API Server..."
uvicorn app.main:app --host 0.0.0.0 --port 8000 &

echo "Starting F.R.I.D.A.Y. Voice Agent..."
python app/voice/agent.py start &

# Wait for any process to exit
wait -n

# Exit with status of process that exited first
exit $?
