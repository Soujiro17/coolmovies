import { css } from "@emotion/react";
import { createTheme, Paper, ThemeProvider, Typography } from "@mui/material";
import Link from "next/link";
import React, { FC, memo, PropsWithChildren, useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../state";
import { uiActions } from "../../../shared/state/ui";
interface MoviesLayoutProps {
  title?: string;
}

const MoviesLayout: FC<PropsWithChildren<MoviesLayoutProps>> = ({ children, title }) => {
  const dispatch = useAppDispatch();
  const uiStore = useAppSelector((state) => state.ui)

  const theme = useMemo(() => createTheme(uiStore.theme), [uiStore.theme])

  useEffect(() => {
    dispatch(uiActions.initTheme())
  }, [dispatch])


  return (
    <ThemeProvider theme={theme}>
      <div css={styles.root}>
        <Paper elevation={3} css={(t) => css({
          ...styles.navBar,
          background: theme.palette.primary.dark,
        })}>
          <Typography>{"EcoPortal"}</Typography>
          <Link href="/" css={{color:'#fff'}}>Home</Link>
        </Paper>

        <div css={styles.body}>
          {title && (
            <Typography variant={"h1"} css={styles.heading}>
              {title}
            </Typography>
          )}

          {children}
        </div>
      </div>
    </ThemeProvider>
  );
};

const styles = {
  root: css({
    height: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }),
  navBar: {
    height: 50,
    alignSelf: "stretch",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 64px",
    borderRadius: 0,
    p: {
      color: "white",
    },
  },
  body: css({
    alignSelf: "stretch",
    padding: 32,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }),
  heading: css({
    marginTop: 16,
    fontSize: "2.75rem",
    textAlign: "center",
    marginBottom: 32,
  }),
  subtitle: css({
    fontWeight: 300,
    textAlign: "center",
    maxWidth: 600,
    margin: "24px 0",
    color: "rgba(0, 0, 0, 0.6)",
  }),
};

export default memo(MoviesLayout);