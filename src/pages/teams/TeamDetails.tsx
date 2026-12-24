import { Box, CardMedia, Link, Typography } from "@mui/material"

type TeamDetailProps = {
  title: string
  members: TeamMember[]
  teamLeader?: string
  resultLink?: string
  imageUrl?: string
}

type TeamMember = {
  name: string
  isLeader?: boolean
}

export function TeamDetails(props: TeamDetailProps) {
  return (
    <Box
      sx={{
        mt: 2,
      }}
    >
      {props.imageUrl && (
        <CardMedia
          component="img"
          image={props.imageUrl}
          alt={props.title}
          sx={{
            height: { xs: 220, md: 300 },
            objectFit: "contain",
            bgcolor: "action.hover",
            borderRadius: 2,
            mb: 3,
          }}
        />
      )}
      <Typography variant="h3" gutterBottom>
        {props.title}
      </Typography>
      {props.members.map((member) => (
        <Typography key={member.name} gutterBottom>
          {member.name}
          {(member.isLeader || member.name === props.teamLeader) && " (MF)"}
        </Typography>
      ))}
      {props.teamLeader &&
        !props.members.some((member) => member.name === props.teamLeader) && (
          <Typography gutterBottom>{props.teamLeader} (MF)</Typography>
        )}
      {props.resultLink && (
        <Box sx={{ mt: 4 }}>
          <Link
            href={props.resultLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ergebnisse
          </Link>
        </Box>
      )}
    </Box>
  )
}
