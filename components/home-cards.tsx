"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import CustomButton from "./CustomButton";
import { type SanityDocument } from "next-sanity";
import slugify from "slugify";

// Type definitions
type FeaturedPost = {
  title: string;
  date: string;
  image: string;
  body: Record<string, unknown>[];
  type: string;
  slug: string;
  isPlaceholder?: boolean;
};

// --- 1. CONFIGURATION & PATHS ---
const SCALE_FACTOR = 1.4;

const svgPaths = {
  // Card 1
  c1_def: "M0 0L159.12 7.44086V104.456C159.12 111.13 153.773 116.574 147.1 116.694L12.4601 119.116C5.61515 119.239 0 113.724 0 106.878V0Z",
  c1_rect: "M0 18.3624C0 7.38363 9.57133 -1.14102 20.4769 0.124802L155.117 15.7527C164.376 16.8273 171.36 24.6692 171.36 33.9902V291.544C171.36 301.366 163.631 309.448 153.819 309.886L19.1788 315.897C8.72789 316.363 0 308.016 0 297.555V18.3624Z",
  c1_decor: "M187.561 240.898C180.271 240.471 170.126 239.297 160.662 237.784C144.366 235.179 129.5 232.061 97.6946 224.58C75.9329 219.461 70.162 218.142 64.1934 216.924C56.3818 215.329 52.2463 214.143 47.0476 212.005C34.6801 206.92 23.8073 198.266 16.122 187.39C8.22797 176.218 3.0208 162.085 0.982713 146.3C-0.0380373 138.394 -0.298805 126.091 0.366782 117.241C1.03202 108.396 3.41156 87.3909 4.53057 80.4861C6.4832 68.4375 9.32437 62.1349 15.2697 56.6635C20.0303 52.2824 24.0911 49.7402 40.939 40.5933C59.5889 30.468 72.1891 23.3765 82.9181 16.9668C94.4392 10.0839 101.405 6.79196 110.533 3.91713C118.358 1.45251 125.27 0.259548 133.03 0.0343586C153.39 -0.556487 172.541 6.44292 196.853 23.3618C200.991 26.2411 205.663 29.6469 214.445 36.1851C220.734 40.8677 228.247 46.2103 231.581 48.372C241.4 54.7381 250.295 58.6122 257.987 59.8726C264.488 60.938 269.437 62.3995 273.893 64.5697C284.522 69.7472 292.541 79.0518 299.015 93.7182C301.08 98.3952 302.178 101.245 306.64 113.51C313.012 131.026 315.584 136.836 320.216 144.171C322.578 147.912 322.913 148.569 323.682 150.974C324.273 152.824 324.342 153.408 324.359 156.762C324.378 160.605 324.154 162.09 323.005 165.739C320.484 173.737 314.67 183.104 305.77 193.507C296.056 204.86 280.688 219.113 265.571 230.791C263.496 232.394 260.847 234.511 259.685 235.495C255.969 238.642 253.641 239.701 251.594 239.176C249.52 238.643 248.276 236.594 247.594 232.587C246.724 227.469 247.512 224.6 250.504 221.993C252.048 220.647 253.941 219.572 260.065 216.561C265.281 213.998 267.642 212.698 271.074 210.503C280.345 204.572 289.003 195.614 296.086 184.624C303.749 172.736 306.869 164.412 305.961 158.286C305.186 153.059 302.359 149.561 293.811 143.25C283.101 135.343 278.834 130.909 274.915 123.61C271.907 118.007 270.139 111.678 269 102.435C266.959 85.8739 253.302 70.2121 228.398 55.8738C210.149 45.3672 183.81 35.0407 158.422 28.4389C150.549 26.3915 149.937 26.3072 141.387 26.0905C133.445 25.8893 121.161 26.0954 114.75 26.5377C78.7626 29.0202 52.4131 37.7452 36.5928 52.4178C27.5346 60.8189 22.7687 69.3476 19.9665 82.1708C17.8252 91.9695 17.1021 98.2766 16.9483 108.498C16.7855 119.316 17.3829 125.599 19.4537 134.847C22.5935 148.868 28.129 161.303 37.6684 175.765C39.2333 178.137 41.5134 181.6 42.7351 183.459C43.9569 185.318 45.271 187.257 45.6554 187.767C49.0561 192.278 64.4506 198.97 90.3586 207.201C121.217 217.005 167.217 228.814 183.282 231.056C184.492 231.225 187.243 231.355 189.395 231.345C196.116 231.314 198.147 230.488 207.98 223.785C215.51 218.651 218.154 216.953 223.385 213.887C231.335 209.229 234.166 207.33 239.042 203.386C254.025 191.268 260.418 176.732 256.896 162.794C255.914 158.911 254.631 155.852 249.651 145.523C231.831 108.563 212.999 84.1168 190.129 68.2537C179.821 61.1045 167.777 55.1588 154.231 50.5318C145.004 47.3802 135.257 45.8818 128.506 46.5772C116.754 47.7877 108.441 52.1975 91.0922 66.4252C80.8127 74.8553 73.4579 80.7353 68.2282 84.7047C59.2345 91.5309 56.5252 94.0857 53.2833 98.7979C50.4112 102.973 49.2173 106.323 48.9964 110.829C48.7777 115.291 49.8727 119.297 52.5019 123.653C56.2768 129.907 63.8093 136.797 72.2137 141.683C74.3961 142.951 74.7331 143.257 77.2974 146.288C86.4739 157.135 99.2711 170.087 109.322 178.7C125.257 192.354 139.363 200.907 151.443 204.238C155.996 205.494 157.729 205.722 162.618 205.707C166.712 205.694 167.371 205.634 169.546 205.077C172.46 204.33 176.319 202.553 178.634 200.891C182.071 198.424 186.212 193.968 189.621 189.067C194.7 181.766 197.761 173.472 198.822 164.139C199.288 160.039 198.998 152.034 198.229 147.785C195.769 134.194 189.635 121.898 180.07 111.385C169.521 99.7905 154.642 91.8376 141.215 90.6174C128.768 89.4864 121.059 95.7701 118.707 108.964C117.98 113.041 118.012 122.834 118.762 125.791C118.862 126.188 119.428 126.486 121.375 127.167C127.57 129.334 135.776 133.024 141.711 136.31C155.995 144.221 164.668 152.856 167.404 161.892C168.265 164.735 168.473 168.956 167.895 171.874C166.126 180.799 160.943 185.366 153.643 184.429C146.979 183.574 138.826 179.191 129.117 171.244C125.826 168.551 117.497 160.611 114.17 156.995C101.857 143.615 92.0959 129.498 88.858 120.389C87.2518 115.87 87.4448 111.917 89.5182 106.865C92.027 100.753 96.633 94.5584 103.226 88.4303C114.718 77.7492 128.857 71.1162 143.667 69.4576C146.911 69.0943 154.065 69.1525 157.4 69.5694C169.057 71.0265 180.368 75.8293 190.74 83.7262C207.796 96.7126 217.445 113.421 220.124 134.612C220.627 138.585 220.555 150.764 220.004 155.013C217.593 173.613 210.978 191.118 200.928 205.493C197.203 210.82 192.011 216.187 189.467 217.339C186.697 218.594 185.439 218.784 179.98 218.773C174.556 218.762 172.364 218.482 166.195 217.007C128.252 207.939 59.8154 167.227 37.0934 140.208C32.0212 134.176 30.4136 130.336 30.1509 123.624C29.9954 119.654 30.28 116.787 31.2008 113.044C36.9476 89.6885 61.3123 63.4716 90.3586 49.3894C110.176 39.7816 130.713 36.1809 150.132 38.9096C164.666 40.9519 182.56 47.5052 196.072 55.7342C211.128 64.9039 223.615 77.5087 235.29 95.324C238.652 100.454 241.374 104.995 249.122 118.407C262.687 141.887 267.004 148.422 276.112 159.263C280.929 164.997 283.193 168.563 284.633 172.686C287.71 181.494 284.653 188.913 274.882 196.35C270.23 199.891 264.958 202.822 250.884 209.696C235.873 217.028 230.762 219.963 226.066 223.95C223.189 226.392 221.484 228.534 219.829 231.784C218.77 233.864 218.286 234.53 216.992 235.684C214.274 238.108 210.178 239.608 203.905 240.478C201.19 240.854 191.197 241.111 187.561 240.898Z",

  // Card 2
  c2_def: "M0 0L159.885 7.78225V102.792C159.885 109.487 154.506 114.939 147.812 115.031L12.4068 116.876C5.58223 116.969 0 111.462 0 104.637V0Z",
  c2_rect: "M0 18.3622C0 7.41942 9.51168 -1.09396 20.3875 0.114471L155.793 15.1595C165.091 16.1926 172.125 24.0519 172.125 33.4072V262.337C172.125 272.254 164.249 280.379 154.336 280.688L18.9309 284.9C8.57224 285.223 0 276.913 0 266.549V18.3622Z",

  // Card 4
  c4_rect: "M0 33.4072C0 24.0518 7.03437 16.1926 16.3325 15.1595L151.737 0.114471C162.613 -1.09396 172.125 7.41941 172.125 18.3622V266.549C172.125 276.913 163.553 285.223 153.194 284.9L17.7891 280.688C7.87619 280.379 0 272.254 0 262.337V33.4072Z",
  c4_decor: "M187.561 240.898C180.271 240.471 170.126 239.297 160.662 237.784C144.366 235.179 129.5 232.061 97.6946 224.58C75.9329 219.461 70.162 218.142 64.1934 216.924C56.3818 215.329 52.2463 214.143 47.0476 212.005C34.6801 206.92 23.8073 198.266 16.122 187.39C8.22797 176.218 3.0208 162.085 0.982713 146.3C-0.0380373 138.394 -0.298805 126.091 0.366782 117.241C1.03202 108.396 3.41156 87.3909 4.53057 80.4861C6.4832 68.4375 9.32437 62.1349 15.2697 56.6635C20.0303 52.2824 24.0911 49.7402 40.939 40.5933C59.5889 30.468 72.1891 23.3765 82.9181 16.9668C94.4392 10.0839 101.405 6.79196 110.533 3.91713C118.358 1.45251 125.27 0.259548 133.03 0.0343586C153.39 -0.556487 172.541 6.44292 196.853 23.3618C200.991 26.2411 205.663 29.6469 214.445 36.1851C220.734 40.8677 228.247 46.2103 231.581 48.372C241.4 54.7381 250.295 58.6122 257.987 59.8726C264.488 60.938 269.437 62.3995 273.893 64.5697C284.522 69.7472 292.541 79.0518 299.015 93.7182C301.08 98.3952 302.178 101.245 306.64 113.51C313.012 131.026 315.584 136.836 320.216 144.171C322.578 147.912 322.913 148.569 323.682 150.974C324.273 152.824 324.342 153.408 324.359 156.762C324.378 160.605 324.154 162.09 323.005 165.739C320.484 173.737 314.67 183.104 305.77 193.507C296.056 204.86 280.688 219.113 265.571 230.791C263.496 232.394 260.847 234.511 259.685 235.495C255.969 238.642 253.641 239.701 251.594 239.176C249.52 238.643 248.276 236.594 247.594 232.587C246.724 227.469 247.512 224.6 250.504 221.993C252.048 220.647 253.941 219.572 260.065 216.561C265.281 213.998 267.642 212.698 271.074 210.503C280.345 204.572 289.003 195.614 296.086 184.624C303.749 172.736 306.869 164.412 305.961 158.286C305.186 153.059 302.359 149.561 293.811 143.25C283.101 135.343 278.834 130.909 274.915 123.61C271.907 118.007 270.139 111.678 269 102.435C266.959 85.8739 253.302 70.2121 228.398 55.8738C210.149 45.3672 183.81 35.0407 158.422 28.4389C150.549 26.3915 149.937 26.3072 141.387 26.0905C133.445 25.8893 121.161 26.0954 114.75 26.5377C78.7626 29.0202 52.4131 37.7452 36.5928 52.4178C27.5346 60.8189 22.7687 69.3476 19.9665 82.1708C17.8252 91.9695 17.1021 98.2766 16.9483 108.498C16.7855 119.316 17.3829 125.599 19.4537 134.847C22.5935 148.868 28.129 161.303 37.6684 175.765C39.2333 178.137 41.5134 181.6 42.7351 183.459C43.9569 185.318 45.271 187.257 45.6554 187.767C49.0561 192.278 64.4506 198.97 90.3586 207.201C121.217 217.005 167.217 228.814 183.282 231.056C184.492 231.225 187.243 231.355 189.395 231.345C196.116 231.314 198.147 230.488 207.98 223.785C215.51 218.651 218.154 216.953 223.385 213.887C231.335 209.229 234.166 207.33 239.042 203.386C254.025 191.268 260.418 176.732 256.896 162.794C255.914 158.911 254.631 155.852 249.651 145.523C231.831 108.563 212.999 84.1168 190.129 68.2537C179.821 61.1045 167.777 55.1588 154.231 50.5318C145.004 47.3802 135.257 45.8818 128.506 46.5772C116.754 47.7877 108.441 52.1975 91.0922 66.4252C80.8127 74.8553 73.4579 80.7353 68.2282 84.7047C59.2345 91.5309 56.5252 94.0857 53.2833 98.7979C50.4112 102.973 49.2173 106.323 48.9964 110.829C48.7777 115.291 49.8727 119.297 52.5019 123.653C56.2768 129.907 63.8093 136.797 72.2137 141.683C74.3961 142.951 74.7331 143.257 77.2974 146.288C86.4739 157.135 99.2711 170.087 109.322 178.7C125.257 192.354 139.363 200.907 151.443 204.238C155.996 205.494 157.729 205.722 162.618 205.707C166.712 205.694 167.371 205.634 169.546 205.077C172.46 204.33 176.319 202.553 178.634 200.891C182.071 198.424 186.212 193.968 189.621 189.067C194.7 181.766 197.761 173.472 198.822 164.139C199.288 160.039 198.998 152.034 198.229 147.785C195.769 134.194 189.635 121.898 180.07 111.385C169.521 99.7905 154.642 91.8376 141.215 90.6174C128.768 89.4864 121.059 95.7701 118.707 108.964C117.98 113.041 118.012 122.834 118.762 125.791C118.862 126.188 119.428 126.486 121.375 127.167C127.57 129.334 135.776 133.024 141.711 136.31C155.995 144.221 164.668 152.856 167.404 161.892C168.265 164.735 168.473 168.956 167.895 171.874C166.126 180.799 160.943 185.366 153.643 184.429C146.979 183.574 138.826 179.191 129.117 171.244C125.826 168.551 117.497 160.611 114.17 156.995C101.857 143.615 92.0959 129.498 88.858 120.389C87.2518 115.87 87.4448 111.917 89.5182 106.865C92.027 100.753 96.633 94.5584 103.226 88.4303C114.718 77.7492 128.857 71.1162 143.667 69.4576C146.911 69.0943 154.065 69.1525 157.4 69.5694C169.057 71.0265 180.368 75.8293 190.74 83.7262C207.796 96.7126 217.445 113.421 220.124 134.612C220.627 138.585 220.555 150.764 220.004 155.013C217.593 173.613 210.978 191.118 200.928 205.493C197.203 210.82 192.011 216.187 189.467 217.339C186.697 218.594 185.439 218.784 179.98 218.773C174.556 218.762 172.364 218.482 166.195 217.007C128.252 207.939 59.8154 167.227 37.0934 140.208C32.0212 134.176 30.4136 130.336 30.1509 123.624C29.9954 119.654 30.28 116.787 31.2008 113.044C36.9476 89.6885 61.3123 63.4716 90.3586 49.3894C110.176 39.7816 130.713 36.1809 150.132 38.9096C164.666 40.9519 182.56 47.5052 196.072 55.7342C211.128 64.9039 223.615 77.5087 235.29 95.324C238.652 100.454 241.374 104.995 249.122 118.407C262.687 141.887 267.004 148.422 276.112 159.263C280.929 164.997 283.193 168.563 284.633 172.686C287.71 181.494 284.653 188.913 274.882 196.35C270.23 199.891 264.958 202.822 250.884 209.697C235.873 217.028 230.762 219.963 226.066 223.95C223.189 226.392 221.484 228.534 219.829 231.784C218.77 233.864 218.286 234.53 216.992 235.684C214.274 238.108 210.178 239.608 203.905 240.478C201.19 240.854 191.197 241.111 187.561 240.898Z",

  // Card 5
  c5_def: "M0 18.5767C0 12.0405 5.13557 6.65756 11.6646 6.35029L146.305 0.0138143C153.283 -0.314594 159.12 5.25441 159.12 12.2403V107.052C159.12 113.899 153.504 119.414 146.658 119.29L12.0185 116.853C5.34596 116.732 0 111.289 0 104.615V18.5767Z",
  c5_rect: "M0 33.9902C0 24.6692 6.98431 16.8273 16.2431 15.7527L150.883 0.124802C161.789 -1.14102 171.36 7.38361 171.36 18.3624V297.555C171.36 308.016 162.632 316.363 152.181 315.897L17.5412 309.886C7.7294 309.448 0 301.366 0 291.544V33.9902Z",
  c5_decor: "M187.561 240.898C180.271 240.471 170.126 239.297 160.662 237.784C144.366 235.179 129.5 232.061 97.6946 224.58C75.9329 219.461 70.162 218.142 64.1934 216.924C56.3818 215.329 52.2463 214.143 47.0476 212.005C34.6801 206.92 23.8073 198.266 16.122 187.39C8.22797 176.218 3.0208 162.085 0.982713 146.3C-0.0380374 138.394 -0.298805 126.091 0.366782 117.241C1.03202 108.396 3.41156 87.3909 4.53057 80.4861C6.4832 68.4375 9.32437 62.135 15.2697 56.6636C20.0303 52.2825 24.0911 49.7402 40.939 40.5933C59.5889 30.468 72.1891 23.3765 82.9181 16.9668C94.4392 10.0839 101.405 6.79196 110.533 3.91713C118.358 1.45251 125.27 0.259548 133.03 0.0343586C153.39 -0.556487 172.541 6.44293 196.853 23.3618C200.991 26.2411 205.663 29.6469 214.445 36.1851C220.734 40.8677 228.247 46.2103 231.581 48.372C241.4 54.7381 250.295 58.6122 257.987 59.8726C264.488 60.938 269.437 62.3996 273.893 64.5697C284.522 69.7472 292.541 79.0519 299.015 93.7182C301.08 98.3953 302.178 101.245 306.64 113.511C313.012 131.026 315.584 136.836 320.216 144.171C322.578 147.912 322.913 148.569 323.682 150.974C324.273 152.824 324.342 153.408 324.359 156.762C324.378 160.605 324.154 162.09 323.005 165.739C320.484 173.737 314.67 183.104 305.77 193.507C296.056 204.86 280.688 219.113 265.571 230.791C263.496 232.394 260.847 234.511 259.685 235.495C255.969 238.642 253.641 239.701 251.594 239.176C249.52 238.643 248.276 236.594 247.594 232.587C246.724 227.469 247.512 224.6 250.504 221.993C252.048 220.647 253.941 219.572 260.065 216.561C265.281 213.998 267.642 212.698 271.074 210.503C280.345 204.572 289.003 195.614 296.086 184.624C303.749 172.736 306.869 164.412 305.961 158.286C305.186 153.059 302.359 149.561 293.811 143.25C283.101 135.343 278.834 130.909 274.915 123.61C271.907 118.007 270.139 111.678 269 102.435C266.959 85.8739 253.302 70.2121 228.398 55.8739C210.149 45.3672 183.81 35.0408 158.422 28.4389C150.549 26.3915 149.937 26.3072 141.387 26.0905C133.445 25.8893 121.161 26.0954 114.75 26.5377C78.7626 29.0202 52.4131 37.7453 36.5928 52.4178C27.5346 60.8189 22.7687 69.3476 19.9665 82.1708C17.8252 91.9696 17.1021 98.2767 16.9483 108.498C16.7855 119.316 17.3829 125.599 19.4537 134.847C22.5935 148.868 28.129 161.303 37.6684 175.765C39.2333 178.137 41.5134 181.6 42.7351 183.459C43.9569 185.318 45.271 187.257 45.6554 187.767C49.0561 192.278 64.4506 198.97 90.3586 207.201C121.217 217.005 167.217 228.814 183.282 231.056C184.492 231.225 187.243 231.355 189.395 231.345C196.116 231.314 198.147 230.488 207.98 223.785C215.51 218.651 218.154 216.953 223.385 213.887C231.335 209.229 234.166 207.33 239.042 203.386C254.025 191.268 260.418 176.732 256.896 162.794C255.914 158.911 254.631 155.852 249.651 145.523C231.831 108.563 212.999 84.1168 190.129 68.2537C179.821 61.1045 167.777 55.1588 154.231 50.5318C145.004 47.3802 135.257 45.8819 128.506 46.5772C116.754 47.7877 108.441 52.1975 91.0922 66.4252C80.8127 74.8553 73.458 80.7353 68.2282 84.7047C59.2345 91.531 56.5252 94.0858 53.2833 98.798C50.4112 102.973 49.2173 106.323 48.9964 110.829C48.7777 115.291 49.8727 119.297 52.5019 123.653C56.2768 129.907 63.8093 136.797 72.2137 141.683C74.3961 142.951 74.7331 143.257 77.2974 146.288C86.4739 157.135 99.2711 170.087 109.322 178.7C125.257 192.354 139.363 200.907 151.443 204.238C155.996 205.494 157.729 205.722 162.618 205.707C166.712 205.694 167.371 205.634 169.546 205.077C172.46 204.33 176.319 202.553 178.634 200.891C182.071 198.424 186.212 193.968 189.621 189.067C194.7 181.766 197.761 173.472 198.822 164.139C199.288 160.039 198.998 152.034 198.229 147.785C195.769 134.194 189.635 121.898 180.07 111.385C169.521 99.7906 154.642 91.8376 141.215 90.6175C128.768 89.4865 121.059 95.7702 118.707 108.964C117.98 113.041 118.012 122.834 118.762 125.792C118.862 126.188 119.428 126.486 121.375 127.167C127.57 129.334 135.776 133.024 141.711 136.31C155.995 144.221 164.668 152.856 167.404 161.892C168.265 164.735 168.473 168.956 167.895 171.874C166.126 180.799 160.943 185.366 153.643 184.429C146.979 183.574 138.826 179.191 129.117 171.245C125.826 168.551 117.497 160.611 114.17 156.995C101.857 143.615 92.0959 129.498 88.858 120.389C87.2518 115.87 87.4448 111.917 89.5182 106.865C92.027 100.753 96.633 94.5585 103.226 88.4303C114.718 77.7492 128.857 71.1162 143.667 69.4576C146.911 69.0943 154.065 69.1525 157.4 69.5694C169.057 71.0265 180.368 75.8293 190.74 83.7262C207.796 96.7126 217.445 113.421 220.124 134.612C220.627 138.585 220.555 150.764 220.004 155.013C217.593 173.613 210.978 191.118 200.928 205.493C197.203 210.82 192.011 216.187 189.467 217.339C186.697 218.594 185.439 218.784 179.98 218.773C174.556 218.762 172.364 218.482 166.195 217.007C128.252 207.939 59.8154 167.227 37.0934 140.208C32.0212 134.176 30.4136 130.336 30.1509 123.624C29.9954 119.654 30.28 116.787 31.2008 113.044C36.9476 89.6885 61.3123 63.4716 90.3586 49.3894C110.176 39.7816 130.713 36.1809 150.132 38.9096C164.666 40.9519 182.56 47.5052 196.072 55.7342C211.128 64.9039 223.615 77.5087 235.29 95.324C238.652 100.454 241.374 104.995 249.122 118.407C262.687 141.887 267.004 148.422 276.112 159.263C280.929 164.997 283.193 168.563 284.633 172.686C287.71 181.494 284.653 188.913 274.882 196.35C270.23 199.891 264.958 202.822 250.884 209.697C235.873 217.028 230.762 219.963 226.066 223.95C223.189 226.392 221.484 228.534 219.829 231.784C218.77 233.864 218.286 234.53 216.992 235.684C214.274 238.108 210.178 239.608 203.905 240.478C201.19 240.854 191.197 241.111 187.561 240.898Z",

  // Arrow Icon paths
  // --- ARROW PATHS (Restored Original Data) ---
    a1: "M7.2959 0.382812C7.43279 0.390155 7.5652 0.435745 7.67676 0.515625C7.79052 0.597098 7.87809 0.710366 7.92871 0.84082L7.93164 0.848633L7.93555 0.857422C8.19078 1.43513 8.30792 2.06442 8.27832 2.69531L8.27637 2.7373L8.28418 2.7793C8.28462 2.78177 8.28385 2.78468 8.2832 2.78711C8.28254 2.78947 8.28185 2.79207 8.28027 2.79395C8.27876 2.79573 8.27651 2.79681 8.27441 2.79785C8.27214 2.79891 8.26911 2.7998 8.2666 2.7998C8.26419 2.79978 8.26196 2.79885 8.25977 2.79785C8.25763 2.79686 8.25547 2.7957 8.25391 2.79395C8.25231 2.79204 8.25066 2.78951 8.25 2.78711C8.24935 2.78468 8.24956 2.78177 8.25 2.7793L8.25488 2.75L8.25586 2.71973C8.26362 2.27302 8.20473 1.82733 8.08301 1.39746C8.01968 1.16465 7.91424 0.946287 7.77441 0.75C7.73084 0.65471 7.66365 0.578212 7.57812 0.52832C7.52921 0.499792 7.48253 0.483982 7.44434 0.475586C7.42512 0.471383 7.40681 0.469252 7.3916 0.467773C7.38408 0.467048 7.37663 0.46612 7.37012 0.46582H7.32617C6.75763 0.50503 5.58485 0.514846 4.45898 0.605469L4 0.647461C3.2957 0.686855 2.60278 0.843519 1.9502 1.11133L1.9248 1.12305C1.75572 1.20759 1.64734 1.3617 1.57129 1.51562C1.49251 1.67514 1.42389 1.88549 1.36035 2.15234L1.35742 2.16113L1.35645 2.16992C1.27805 2.58763 1.23497 3.01158 1.22852 3.43652C1.13121 5.78434 1.13184 9.96118 1.13184 14.2686C1.13184 18.0371 1.15028 21.7929 1.25293 24.1602L1.30176 25.0859C1.31612 25.3073 1.39258 25.7 1.47559 26.0898C1.56076 26.4899 1.66275 26.9287 1.73438 27.251L1.7793 27.4541L1.97363 27.5264C2.78625 27.8291 3.64869 27.9764 4.51562 27.9619C5.37996 28.0289 6.24887 27.9239 7.07227 27.6523L7.26855 27.5879L7.32227 27.3887C7.63845 26.2098 7.8207 24.998 7.86719 23.7783C7.94002 22.4902 8.03711 20.4386 8.03711 18.0957C8.17007 13.6019 8.1709 8.09804 8.1709 4.78223C8.17142 4.76239 8.17937 4.74356 8.19336 4.72949C8.20502 4.71783 8.22021 4.71057 8.23633 4.70801C8.25257 4.71052 8.26756 4.71776 8.2793 4.72949C8.29245 4.74264 8.30033 4.75986 8.30176 4.77832C8.3261 8.11932 8.43554 13.6154 8.43555 18.0596V23.7637C8.39521 24.9067 8.26402 26.0448 8.04297 27.167L8.04102 27.1787L8.03906 27.1914C7.99206 27.5477 7.82611 27.8761 7.57129 28.1279C6.60883 28.5577 5.55764 28.7518 4.50488 28.6885L4.48535 28.6865L4.46582 28.6875C3.41608 28.732 2.36988 28.5422 1.40234 28.1338C1.15114 27.9175 0.966241 27.6355 0.871094 27.3193L0.831055 27.1592L0.71582 26.6602C0.646381 26.3261 0.59183 25.9892 0.551758 25.6504L0.50293 25.1416C0.383097 23.3043 0.382813 20.0176 0.382812 16.4531C0.443308 11.59 0.660888 6.23012 0.830078 3.43848V3.43066L0.831055 3.42285C0.843443 2.78381 0.969726 2.15226 1.2041 1.55762L1.20801 1.5459C1.30461 1.27504 1.49857 1.04942 1.75195 0.914062C2.27698 0.696394 2.83297 0.562245 3.39941 0.514648L3.40332 0.513672C4.77054 0.382894 6.4779 0.382816 7.2959 0.382812Z",
    a2: "M22.0709 13.9246L25.5348 14.2205L22.0612 14.5398C21.7553 14.5407 21.3477 14.5623 20.8981 14.5828C20.4329 14.6039 19.9097 14.6238 19.3678 14.6238C18.0021 14.62 16.6377 14.5414 15.2809 14.3855V14.3845L15.2672 14.3836C15.2473 14.382 15.2288 14.373 15.2155 14.3582C15.2029 14.3442 15.1962 14.3261 15.1959 14.3074C15.1968 14.3007 15.1989 14.294 15.2018 14.2879C15.2055 14.2801 15.211 14.2731 15.2174 14.2674C15.2237 14.2618 15.231 14.2575 15.2389 14.2547C15.247 14.2518 15.2557 14.2503 15.2643 14.2508L15.278 14.2517H15.2916C15.7285 14.2454 16.3731 14.1855 17.0817 14.1179C17.7944 14.05 18.5848 13.9726 19.3424 13.9246H22.0709Z",
    a3: "M23.5438 10.0686C23.5472 10.0682 23.5506 10.069 23.5536 10.0705C24.1354 10.5322 26.3317 12.1054 27.5145 13.1936L27.5282 13.2063L27.5428 13.217C27.9403 13.5178 28.2706 13.8973 28.5165 14.3303C28.5194 14.3931 28.5107 14.4564 28.4891 14.5158C28.4608 14.5936 28.4125 14.6625 28.3495 14.716L28.3299 14.7336C28.0169 15.0398 27.6829 15.3241 27.3299 15.5832L27.329 15.5842C25.8278 16.6922 23.1915 18.3561 22.6659 18.6272C22.6535 18.6303 22.641 18.6314 22.6288 18.6272C22.6137 18.6219 22.6005 18.6118 22.5926 18.5979C22.5848 18.584 22.5825 18.5676 22.5858 18.552C22.5891 18.5364 22.5974 18.5214 22.6102 18.5119C22.9119 18.3102 23.7934 17.6119 24.7294 16.8449C25.6947 16.0539 26.7506 15.1648 27.3631 14.6135L27.6503 14.3557L27.3905 14.0715C26.3835 12.9687 24.0699 10.6416 23.5301 10.0901C23.5297 10.0884 23.5291 10.0869 23.5292 10.0852C23.5293 10.0811 23.5303 10.0765 23.5331 10.0735C23.5358 10.0705 23.5399 10.0691 23.5438 10.0686Z",
};

// Memoized Arrow Icon
const ArrowIcon = memo(({ color = "white" }: { color?: string }) => (
  <div 
    className="relative mb-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    // Explicitly scale the icon size so it doesn't look tiny on large cards
    style={{ width: 29 * (SCALE_FACTOR * 0.8), height: 29 * (SCALE_FACTOR * 0.8) }}
  >
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.9 29.1">
      <g>
        {/* CHANGED: fill={color} ensures it is solid white/blue instead of invisible black */}
        <path d={svgPaths.a1} fill={color} stroke={color} strokeWidth="0.5" />
        <path d={svgPaths.a2} fill={color} stroke={color} strokeWidth="0.5" />
        <path d={svgPaths.a3} fill={color} stroke={color} strokeWidth="0.5" />
      </g>
    </svg>
  </div>
));
ArrowIcon.displayName = "ArrowIcon";

// Memoized Card Component to prevent heavy SVG repaints
const CardItem = memo(({ post, index }: { post: FeaturedPost; index: number }) => {
  const cardLink = !post.isPlaceholder
    ? `/insight-&-solution/inspirasi/${post.type}/${post.slug}`
    : "#";

  const handleCardClick = () => {
    if (post.isPlaceholder) return;
    localStorage.setItem("articleTitle", post.title);
    localStorage.setItem("articleBody", JSON.stringify(post.body));
    localStorage.setItem("articleDate", post.date);
    localStorage.setItem("articleImage", post.image);
  };

  const Content = (
    <>
      {/* CARD 1 */}
      {index === 0 && (
        <div 
          className="group relative cursor-pointer overflow-hidden rounded-[16px]"
          style={{ width: 171.36 * SCALE_FACTOR, height: 319.005 * SCALE_FACTOR }}
        >
            <div className="absolute inset-0">
                <svg className="block size-full" preserveAspectRatio="none" viewBox="0 0 171.36 315.915">
                    <defs><clipPath id={`c${index}-c`}><path d={svgPaths.c1_rect} /></clipPath></defs>
                    <image href={post.image} width="171.36" height="315.915" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${index}-c)`} />
                </svg>
            </div>
            <div className="absolute left-[3.5%] bottom-[5%] w-[93%] h-[37%] transition-opacity duration-500 group-hover:opacity-0">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159.12 119.118">
                    <path d={svgPaths.c1_def} fill={`url(#p${index})`} />
                    <defs><linearGradient id={`p${index}`} gradientUnits="userSpaceOnUse" x1="79.56" x2="79.56" y1="0" y2="119.34">
                        <stop stopColor="#391818" stopOpacity="0" /><stop offset="0.37" stopColor="#4E1919" stopOpacity="0.57" /><stop offset="0.88" stopColor="#482B14" />
                    </linearGradient></defs>
                </svg>
            </div>
            <div className="absolute inset-0 top-full transition-all duration-500 ease-out group-hover:top-0 rounded-[16px] overflow-hidden">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 171.36 315.915"><path d={svgPaths.c1_rect} fill="#52A228" opacity="0.9" /></svg>
            </div>
            <div className="absolute h-[75%] w-[190%] left-[-40%] top-[12%] opacity-0 scale-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 324.36 240.975"><path d={svgPaths.c1_decor} fill="#7BD04B" opacity="0.3" /></svg>
            </div>
            <div className="absolute top-[74%] w-full transition-all duration-500 group-hover:top-[35%] flex flex-col items-center">
                <ArrowIcon />
                <p className="font-formata font-medium leading-[1.16] text-[20px] text-center text-white w-[80%] mx-auto">{post.title}</p>
                <p className="font-formata mt-2 text-[14px] text-center text-nowrap text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{post.isPlaceholder ? "" : "Lihat Selengkapnya"}</p>
            </div>
        </div>
      )}

      {/* CARD 2 */}
      {index === 1 && (
        <div 
          className="group relative cursor-pointer overflow-hidden rounded-[16px]"
          style={{ width: 172.125 * SCALE_FACTOR, height: 287.64 * SCALE_FACTOR }}
        >
            <div className="absolute inset-0">
               <svg className="block size-full" preserveAspectRatio="none" viewBox="0 0 172.125 284.909">
                   <defs><clipPath id={`c${index}-c`}><path d={svgPaths.c2_rect} /></clipPath></defs>
                   <image href={post.image} width="172.125" height="284.909" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${index}-c)`} />
               </svg>
            </div>
            <div className="absolute left-[3.5%] bottom-[3%] w-[93%] h-[41%] transition-opacity duration-500 group-hover:opacity-0">
               <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159.885 116.877">
                   <path d={svgPaths.c2_def} fill={`url(#p${index})`} />
                   <defs><linearGradient id={`p${index}`} gradientUnits="userSpaceOnUse" x1="79.94" x2="79.94" y1="0" y2="117.045">
                       <stop stopColor="#391818" stopOpacity="0" /><stop offset="0.37" stopColor="#4E1919" stopOpacity="0.57" /><stop offset="0.88" stopColor="#482B14" />
                   </linearGradient></defs>
               </svg>
            </div>
            <div className="absolute inset-0 top-full transition-all duration-500 ease-out group-hover:top-0 rounded-[16px] overflow-hidden">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 172.125 284.909"><path d={svgPaths.c2_rect} fill="#0072CB" opacity="0.9" /></svg>
            </div>
            <div className="absolute h-[84%] w-[188%] left-[-40%] top-[50%] translate-y-[-50%] opacity-0 scale-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 324.36 240.975"><path d={svgPaths.c1_decor} fill="#7BC8FE" opacity="0.2" /></svg>
            </div>
            <div className="absolute top-[66%] w-full transition-all duration-500 group-hover:top-[25%] flex flex-col items-center">
                <ArrowIcon />
                <p className="font-formata font-medium leading-[1.16] text-[20px] text-center text-white w-[80%] mx-auto">{post.title}</p>
                <p className="font-formata mt-2 text-[14px] text-center text-nowrap text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{post.isPlaceholder ? "" : "Lihat Selengkapnya"}</p>
            </div>
        </div>
      )}

      {/* CARD 3 */}
      {index === 2 && (
        <div 
          className="group relative cursor-pointer overflow-hidden rounded-[24px]"
          style={{ width: 172.89 * SCALE_FACTOR, height: 260.1 * SCALE_FACTOR }}
        >
            <div className="absolute inset-0 rounded-[24px]">
                <Image src={post.image} alt={post.title} fill unoptimized className="object-cover rounded-[24px]" />
            </div>
            <div className="absolute bottom-[2%] left-[3.5%] w-[93%] h-[41%] backdrop-blur-[2px] bg-gradient-to-b from-[rgba(57,24,24,0)] via-[rgba(78,25,25,0.573)] to-[#482b14] rounded-bl-[18px] rounded-br-[18px] transition-opacity duration-500 group-hover:opacity-0" />
            <div className="absolute inset-0 top-full transition-all duration-500 ease-out group-hover:top-0 rounded-[24px] bg-[#f14f11] opacity-90" />
            <div className="absolute h-[92%] w-[187%] left-[-40%] top-[50%] translate-y-[-50%] opacity-0 scale-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 324.36 240.975"><path d={svgPaths.c1_decor} fill="#FDD2AB" opacity="0.15" /></svg>
            </div>
            <div className="absolute top-[71%] w-full transition-all duration-500 group-hover:top-[30%] flex flex-col items-center">
                <ArrowIcon />
                <p className="font-formata font-medium leading-[1.16] text-[20px] text-center text-white w-[80%] mx-auto">{post.title}</p>
                <p className="font-formata mt-2 text-[14px] text-center text-nowrap text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{post.isPlaceholder ? "" : "Lihat Selengkapnya"}</p>
            </div>
        </div>
      )}

      {/* CARD 4 */}
      {index === 3 && (
        <div 
          className="group relative cursor-pointer overflow-hidden rounded-[16px]"
          style={{ width: 172.125 * SCALE_FACTOR, height: 287.64 * SCALE_FACTOR }}
        >
            <div className="absolute inset-0">
               <svg className="block size-full" preserveAspectRatio="none" viewBox="0 0 172.125 284.909">
                   <defs><clipPath id={`c${index}-c`}><path d={svgPaths.c4_rect} /></clipPath></defs>
                   <image href={post.image} width="172.125" height="284.909" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${index}-c)`} />
               </svg>
            </div>
            <div className="absolute left-[3.5%] bottom-[2.5%] w-[93%] h-[44%] transition-opacity duration-500 group-hover:opacity-0">
               <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159.885 124.625">
                   <path d={svgPaths.c2_def} fill={`url(#p${index})`} />
                   <defs><linearGradient id={`p${index}`} gradientUnits="userSpaceOnUse" x1="79.94" x2="79.94" y1="-0.65" y2="124.8">
                       <stop stopColor="#391818" stopOpacity="0" /><stop offset="0.37" stopColor="#4E1919" stopOpacity="0.57" /><stop offset="0.88" stopColor="#482B14" />
                   </linearGradient></defs>
               </svg>
            </div>
            <div className="absolute inset-0 top-full transition-all duration-500 ease-out group-hover:top-0 rounded-[16px] overflow-hidden">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 172.125 284.909"><path d={svgPaths.c4_rect} fill="#FFEB41" opacity="0.9" /></svg>
            </div>
            <div className="absolute h-[84%] w-[188%] left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] opacity-0 scale-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 324.36 240.975"><path d={svgPaths.c4_decor} fill="#FFFDC1" opacity="0.3" /></svg>
            </div>
            <div className="absolute top-[70%] w-full transition-all duration-500 group-hover:top-[32%] flex flex-col items-center">
                <ArrowIcon color="#07294A" />
                <p className="font-formata font-medium leading-[1.16] text-[20px] text-center text-white transition-colors duration-500 group-hover:text-[#07294a] w-[85%] mx-auto">{post.title}</p>
                <p className="font-formata mt-2 text-[14px] text-center text-nowrap text-[#07294a] opacity-0 transition-opacity duration-500 group-hover:opacity-100">{post.isPlaceholder ? "" : "Lihat Selengkapnya"}</p>
            </div>
        </div>
      )}

      {/* CARD 5 */}
      {index === 4 && (
        <div 
          className="group relative cursor-pointer overflow-hidden rounded-[16px]"
          style={{ width: 171.36 * SCALE_FACTOR, height: 319.005 * SCALE_FACTOR }}
        >
            <div className="absolute inset-0">
               <svg className="block size-full" preserveAspectRatio="none" viewBox="0 0 171.36 315.915">
                   <defs><clipPath id={`c${index}-c`}><path d={svgPaths.c5_rect} /></clipPath></defs>
                   <image href={post.image} width="171.36" height="315.915" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${index}-c)`} />
               </svg>
            </div>
            <div className="absolute left-[3.5%] bottom-[3.5%] w-[93%] h-[38%] transition-opacity duration-500 group-hover:opacity-0">
               <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 159.12 119.292">
                   <path d={svgPaths.c5_def} fill={`url(#p${index})`} />
                   <defs><linearGradient id={`p${index}`} gradientUnits="userSpaceOnUse" x1="79.56" x2="79.56" y1="-0.58" y2="119.5">
                       <stop stopColor="#391818" stopOpacity="0" /><stop offset="0.37" stopColor="#4E1919" stopOpacity="0.57" /><stop offset="0.88" stopColor="#482B14" />
                   </linearGradient></defs>
               </svg>
            </div>
            <div className="absolute inset-0 top-full transition-all duration-500 ease-out group-hover:top-0 rounded-[16px] overflow-hidden">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 171.36 315.915"><path d={svgPaths.c5_rect} fill="#294B1C" opacity="0.9" /></svg>
            </div>
            <div className="absolute h-[75%] w-[190%] left-[-40%] top-[12%] opacity-0 scale-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 324.36 240.975"><path d={svgPaths.c5_decor} fill="#459020" opacity="0.3" /></svg>
            </div>
            <div className="absolute top-[71%] w-full transition-all duration-500 group-hover:top-[29%] flex flex-col items-center">
                <ArrowIcon />
                <p className="font-formata font-medium leading-[1.16] text-[20px] text-center text-white w-[85%] mx-auto">{post.title}</p>
                <p className="font-formata mt-2 text-[14px] text-center text-nowrap text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{post.isPlaceholder ? "" : "Lihat Selengkapnya"}</p>
            </div>
        </div>
      )}
    </>
  );

  return post.isPlaceholder ? (
    <div className="cursor-default select-none">{Content}</div>
  ) : (
    <Link href={cardLink} onClick={handleCardClick} className="select-none">
      {Content}
    </Link>
  );
});
CardItem.displayName = "CardItem";

export default function HomeCardsSection() {
  const [featuredPosts, setFeaturedPosts] = useState<FeaturedPost[]>([]);

  useEffect(() => {
    const fetchFeaturedPosts = async () => {
      try {
        const response = await fetch("/api");
        if (!response.ok) throw new Error("Failed to fetch featured posts");
        const data = await response.json();
        
        let transformedPosts = data?.featuredPosts?.map((post: SanityDocument) => ({
            title: post.title,
            date: new Date(post.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }),
            image: post.imageUrl || "https://placehold.co/262x179.png?text=Placeholder",
            body: post.body || [],
            type: post._type,
            slug: slugify(post.title, { lower: true, remove: /[*+~.()'"!:@]/g }),
            isPlaceholder: false
          })) || [];
        
        if (transformedPosts.length < 5) {
          const defaults = Array(5 - transformedPosts.length).fill({
            title: "Coming Soon",
            date: "",
            image: "https://placehold.co/400x600.png?text=Coming+Soon",
            body: [],
            type: "default",
            slug: "#",
            isPlaceholder: true
          });
          transformedPosts = [...transformedPosts, ...defaults];
        } else {
            transformedPosts = transformedPosts.slice(0, 5);
        }
        setFeaturedPosts(transformedPosts);
      } catch (error) {
        console.error("Error fetching featured posts: ", error);
      }
    };
    fetchFeaturedPosts();
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth out the scroll physics to reduce jitter
  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  const y1 = useTransform(smoothProgress, [0, 1], [100, -200]);
  const y2 = useTransform(smoothProgress, [0, 1], [150, -250]);
  const y3 = useTransform(smoothProgress, [0, 1], [200, -300]);
  const y4 = useTransform(smoothProgress, [0, 1], [150, -250]);
  const y5 = useTransform(smoothProgress, [0, 1], [100, -200]);

  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.7]);
  const transforms = [y1, y2, y3, y4, y5];

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden select-none">
      <motion.div className="flex flex-col justify-center items-center h-full gap-0 px-8" style={{ opacity }}>
        <div className="flex justify-center items-center gap-8">
          {featuredPosts.map((post, index) => (
            <motion.div 
                key={index} 
                style={{ y: transforms[index], willChange: "transform" }} // Optimized for GPU
                className="shrink-0 relative"
            >
              <CardItem post={post} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div style={{ y: transforms[2], willChange: "transform" }}>
          <CustomButton text="Selengkapnya" className="-mt-2" color="var(--color-custom-hijau-SAI-500)" href="/insight-&-solution/inspirasi" />
        </motion.div>
      </motion.div>
    </div>
  );
}