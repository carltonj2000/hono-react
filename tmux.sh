#!/bin/bash
SESSION="hono-react"
tmux new-session -d -s $SESSION -n "nvim"
tmux send-keys -t $SESSION:nvim "nvim README.md" C-m
tmux new-window -n "dev"
tmux send-keys -t $SESSION:dev "npm run dev" C-m
tmux new-window -n "git"
tmux attach -t $SESSION:nvim
